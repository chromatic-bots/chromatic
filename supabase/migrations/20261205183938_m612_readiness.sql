begin;
-- Only fresh, confirmed live adult proof is eligible for hosted inference until
-- provider/guardian and under-18 data processing requirements are approved.
create or replace function public.m610_gate(p_user text,p_session text,p_adult boolean,p_memory boolean) returns text language plpgsql security invoker set search_path='' as $$
declare r public.kid_live_eligibility%rowtype;
begin
 if p_adult is null or p_memory is null or p_session is null then return 'eligibility'; end if;
 select * into r from public.kid_live_eligibility where user_id=p_user;
 if not found then return 'eligibility'; end if;
 if r.state<>'ready' or r.session_id is distinct from p_session or r.challenge_id is not null or not r.chat_allowed or not r.adult_verified or r.checked_at>clock_timestamp()+interval '5 seconds' or r.checked_at<clock_timestamp()-interval '60 seconds' or (p_memory and not r.memory_allowed) then return 'eligibility'; end if;
 return 'ok';
end $$;
-- Old entry points are not used by the current runtime. The nested invoker
-- functions m67_reserve, m6_finish and m4_finish must retain service-role access.
revoke execute on function public.m5_reserve(text,text,text,text,text[],integer,text),public.m5_settings(text,jsonb),public.m5_finish(text,text,integer,integer,integer,text,jsonb,integer),public.m6_reserve(text,text,text,text,text[],integer,text,text),public.m65_reserve(text,text,text,text,text[],integer,text,text,text,boolean),public.m66_reserve(text,text,text,text,text[],integer,text,text,text,boolean) from service_role,public,anon,authenticated;
-- Durable aggregate-only conservative estimate; no user, prompt or request IDs.
alter table public.service_controls add column moderation_budget_microusd bigint not null default 10000000 check(moderation_budget_microusd between 0 and 100000000);
create table public.moderation_monthly_budget(
 month_utc date primary key check(extract(day from month_utc)=1),
 reserved_microusd bigint not null default 0 check(reserved_microusd>=0),
 calls bigint not null default 0 check(calls>=0)
);
alter table public.moderation_monthly_budget enable row level security;
revoke all on public.moderation_monthly_budget from public,anon,authenticated;
grant select,insert,update,delete on public.moderation_monthly_budget to service_role;
create function public.m612_charge_safety(p_body_bytes integer) returns boolean language plpgsql security invoker set search_path='' as $$
declare month_key date; cost bigint; cap bigint; spent bigint;
begin
 if p_body_bytes is null or p_body_bytes not between 1 and 100000 then return false; end if;
 -- Same lock as admission and consent; includes timeout/failure attempts, no refund.
 perform pg_catalog.pg_advisory_xact_lock(410042,4);
 select moderation_budget_microusd into cap from public.service_controls where singleton and inference_enabled;
 if cap is null then return false; end if;
 month_key:=date_trunc('month',clock_timestamp() at time zone 'UTC')::date;
 -- Conservative estimate: 0.20 USD/million input tokens (bytes as token upper estimate),
 -- 8192 bytes of extra headroom, 1024 microdollars for output and overhead.
 cost:=(p_body_bytes::bigint+8192+4)/5+1024;
 insert into public.moderation_monthly_budget(month_utc) values(month_key) on conflict do nothing;
 select reserved_microusd into spent from public.moderation_monthly_budget where month_utc=month_key for update;
 if spent+cost>cap then return false; end if;
 update public.moderation_monthly_budget set reserved_microusd=reserved_microusd+cost,calls=calls+1 where month_utc=month_key;
 delete from public.moderation_monthly_budget where month_utc<month_key-interval '12 months';
 return true;
end $$;
revoke all on function public.m612_charge_safety(integer) from public,anon,authenticated;
grant execute on function public.m612_charge_safety(integer) to service_role;
notify pgrst,'reload schema';
commit;
