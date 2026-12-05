begin;
do $$
declare u text:='987654321'; s text:='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee'; spent bigint; calls_count bigint;
begin
 if public.m610_gate(u,null,false,false)='ok' then raise exception 'unlinked access'; end if;
 perform public.m69_begin_claim(u,'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee');
 update public.kid_live_eligibility set state='ready',claim_nonce=null,session_id=s where user_id=u;
 perform public.m610_sync(u,s,clock_timestamp(),true,true,false);
 if public.m610_gate(u,s,false,false)='ok' then raise exception 'unverified adult access'; end if;
 perform public.m610_sync(u,s,clock_timestamp(),true,true,true);
 if public.m610_gate(u,s,false,true)<>'ok' then raise exception 'verified adult';end if;
 perform public.m69_begin_delete(u);
 delete from public.kid_live_eligibility where user_id=u;
 if public.m610_gate(u,null,false,false)='ok' then raise exception 'unlink bypass';end if;
 update public.service_controls set inference_enabled=true,moderation_budget_microusd=10000 where singleton;
 if not public.m612_charge_safety(1000) then raise exception 'budget initial reservation';end if;
 select reserved_microusd,calls into spent,calls_count from public.moderation_monthly_budget;
 if spent<>2863 or calls_count<>1 then raise exception 'budget arithmetic: % %',spent,calls_count;end if;
 if public.m612_charge_safety(100000) or public.m612_charge_safety(null) or public.m612_charge_safety(-1) then raise exception 'invalid/exhausted budget';end if;
 update public.service_controls set inference_enabled=false where singleton;
 if public.m612_charge_safety(1000) then raise exception 'kill switch';end if;
 if has_table_privilege('anon','public.moderation_monthly_budget','SELECT') or has_function_privilege('authenticated','public.m612_charge_safety(integer)','EXECUTE') then raise exception 'budget ACL';end if;
 if has_function_privilege('service_role','public.m5_reserve(text,text,text,text,text[],integer,text)','EXECUTE') or has_function_privilege('service_role','public.m66_reserve(text,text,text,text,text[],integer,text,text,text,boolean)','EXECUTE') then raise exception 'legacy ACL';end if;
 if not has_function_privilege('service_role','public.m67_reserve(text,text,text,text,text[],integer,text,text,text,boolean)','EXECUTE') then raise exception 'required nested ACL';end if;
end $$;
rollback;
