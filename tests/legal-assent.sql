begin;
do $$
declare u text:='987654321';g text:='987654322';ch text:='987654323';ro text:='987654324';req text;r jsonb;
begin
 insert into public.guild_settings(guild_id,enabled,provider,model,allowed_channels,allowed_funding,funding_source) values(g,true,'openai','gpt-4.1',array[ch],'both','guild');
 insert into public.role_policies(guild_id,role_id,allowed) values(g,ro,true);
 perform public.m66_consent(u,true);
 if public.m66_gate(g,u)<>'consent' then raise exception 'legacy consent grandfathered';end if;
 if public.m6143_accept(u,'old',true) or public.m6143_accept(u,'2026-12-05-v1',false) then raise exception 'stale/non-US accepted';end if;
 if not public.m6143_accept(u,'2026-12-05-v1',true) or public.m66_gate(g,u)<>'ok' then raise exception 'valid assent denied';end if;
 req:='i:'||floor((extract(epoch from clock_timestamp())*1000-1420070400000)*4194304)::text;
 r:=public.m67_reserve(req,g,u,ch,array[ro],20,'guild',null,null,false);
 if r->>'reason' is distinct from 'server_assent' then raise exception 'shared funding acknowledgment bypass';end if;
 if not public.m6143_server_accept(g,u,'2026-12-05-v1') then raise exception 'server assent denied';end if;
 r:=public.m67_reserve(req,g,u,ch,array[ro],20,'guild',null,null,false);
 if r->>'ok' is distinct from 'true' then raise exception 'approved shared funding denied %',r;end if;
 perform public.m66_consent(u,false);
 if public.m66_gate(g,u)<>'consent' then raise exception 'withdrawal bypass';end if;
 insert into public.dashboard_sessions(session_hash,user_id,expires_at) values(repeat('a',64),u,clock_timestamp()+interval '1 hour');
 perform public.m6_delete_account(u);
 if exists(select 1 from public.dashboard_sessions where user_id=u) then raise exception 'account deletion left other dashboard sessions';end if;
 if has_function_privilege('anon','public.m6143_accept(text,text,boolean)','EXECUTE') or has_function_privilege('authenticated','public.m6143_server_accept(text,text,text)','EXECUTE') then raise exception 'assent ACL';end if;
end $$;
rollback;
