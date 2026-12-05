begin;
do $$
declare g text:='987654321'; u text:='987654322'; ch text:='987654323'; ro text:='987654324'; req text; r jsonb; c record; n integer:=0; sid text:='aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
begin
 insert into public.guild_settings(guild_id,enabled,provider,model,allowed_models,allowed_channels,allowed_funding,funding_source) values(g,true,'anthropic','claude-haiku-5-5',array['openai:gpt-4.1'],array[ch],'both','guild');
 insert into public.role_policies(guild_id,role_id,allowed) values(g,ro,true);
 perform public.m6143_accept(u,'2026-12-05-v1',true);
 perform public.m6143_server_accept(g,u,'2026-12-05-v1');
 perform public.m69_begin_claim(u,sid::uuid);
 update public.kid_live_eligibility set state='ready',claim_nonce=null,session_id=sid where user_id=u;
 perform public.m610_sync(u,sid,clock_timestamp(),true,true,true);
 insert into public.credentials(user_id,provider,key_version,nonce,tag,ciphertext,available_models,models_checked_at) values(u,'openai',1,decode(repeat('01',12),'hex'),decode(repeat('02',16),'hex'),decode('03','hex'),array['gpt-4.1','gpt-4o'],clock_timestamp());
 if not public.m612_preferences(u,true,'personal',true,'openai:gpt-4.1') then raise exception 'preference setup';end if;
 for c in select * from (values
 (null::text,null::text,'openai','gpt-4.1','personal'),
 ('personal',null,'openai','gpt-4.1','personal'),
 ('guild',null,'anthropic','claude-haiku-5-5','guild'),
 ('personal','default','anthropic','claude-haiku-5-5','personal'),
 ('personal','anthropic:claude-haiku-5-5','anthropic','claude-haiku-5-5','personal'),
 ('guild','openai:gpt-4.1','openai','gpt-4.1','guild')
 ) as t(payer,choice,provider,model,funding) loop
  n:=n+1;req:='i:'||(floor((extract(epoch from clock_timestamp())*1000-1420070400000)*4194304)+n)::text;
  r:=public.m610_reserve(req,g,u,ch,array[ro],10,c.payer,c.choice,null,false,sid,false,false);
  if r->>'ok' is distinct from 'true' or r->>'provider' is distinct from c.provider or r->>'model' is distinct from c.model or r->>'funding' is distinct from c.funding then raise exception 'routing mismatch % %',c,r; end if;
  if r->>'custom_instructions' is distinct from '' or right(r->>'instructions',2) is distinct from E'\n\n' then raise exception 'empty instruction payload shape';end if;
  if (r->>'reserved_tokens')::integer <> 10+octet_length(r->>'instructions')+128+(r->>'output_limit')::integer then raise exception 'instruction reservation mismatch';end if;
  if (select count(*) from public.quota_reservations where request_id=req and model=c.model and provider=c.provider and funding_source=c.funding)<>1 then raise exception 'not exactly one reservation';end if;
  if (public.m610_reserve(req,g,u,ch,array[ro],10,c.payer,c.choice,null,false,sid,false,false)->>'reason') is distinct from 'duplicate' then raise exception 'duplicate admitted';end if;
  delete from public.quota_reservations where request_id=req;
 end loop;
 perform public.m612_preferences(u,false,null,true,'openai:gpt-4o');
 req:='i:'||(floor((extract(epoch from clock_timestamp())*1000-1420070400000)*4194304)+7)::text;
 r:=public.m610_reserve(req,g,u,ch,array[ro],10,'personal',null,null,false,sid,false,false);
 if r->>'reason' is distinct from 'personal_model' or exists(select 1 from public.quota_reservations where request_id=req) then raise exception 'forbidden preference admitted or silently replaced %',r;end if;
 perform public.m612_preferences(u,false,null,true,null);
 if (select preferred_funding from public.user_settings where user_id=u) is distinct from 'personal' then raise exception 'model write altered funding';end if;
 r:=public.m610_reserve(req,g,u,ch,array[ro],10,'personal',null,null,false,sid,false,false);
 if r->>'model' is distinct from 'claude-haiku-5-5' then raise exception 'reset failed %',r;end if;
 if has_function_privilege('anon','public.m612_preferences(text,boolean,text,boolean,text)','EXECUTE') or has_function_privilege('authenticated','public.m612_preferences(text,boolean,text,boolean,text)','EXECUTE') then raise exception 'preference ACL';end if;
end $$;
rollback;
