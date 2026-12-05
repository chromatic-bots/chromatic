begin;
do $$
declare u text:='987654322'; g text:='987654323'; n bytea:=decode(repeat('01',12),'hex'); n2 bytea:=decode(repeat('04',12),'hex'); t bytea:=decode(repeat('02',16),'hex'); ct bytea:=decode('03','hex');
begin
 insert into public.user_settings(user_id,preferred_funding) values(u,'personal');
 insert into public.guild_settings(guild_id) values(g);
 insert into public.credentials(user_id,provider,key_version,nonce,tag,ciphertext) values(u,'openai',1,n,t,ct),(u,'anthropic',1,n,t,ct);
 insert into public.credentials(guild_id,provider,key_version,nonce,tag,ciphertext) values(g,'openai',1,n,t,ct);
 if public.m6122_select(u,'openai','select','gpt-4.1') then raise exception 'unknown access selected';end if;
 if not public.m6122_discovery('user',u,'openai',n,array['gpt-4.1','gpt-4o']) or not public.m6122_discovery('user',u,'anthropic',n,array['claude-haiku-5-5']) then raise exception 'discovery';end if;
 if (select available_models from public.credentials where guild_id=g) is not null then raise exception 'scope leak';end if;
 if public.m6122_discovery('user',u,'openai',n2,array['gpt-4o']) or public.m6122_discovery('user',u,'openai',n,array['claude-haiku-5-5']) then raise exception 'invalid discovery';end if;
 if not public.m6122_select(u,'openai','select','gpt-4.1') or not public.m6122_select(u,'openai','default',null) then raise exception 'openai default';end if;
 if not public.m6122_select(u,'anthropic','select','claude-haiku-5-5') then raise exception 'anthropic select';end if;
 if (select preferred_model from public.user_settings where user_id=u) is distinct from 'openai:gpt-4.1' then raise exception 'nondefault selection switched default';end if;
 if not public.m6122_select(u,'anthropic','default',null) then raise exception 'switch default';end if;
 perform public.m6122_select(u,'openai','clear',null);
 if (select preferred_model from public.user_settings where user_id=u) is distinct from 'anthropic:claude-haiku-5-5' then raise exception 'stale clear changed default';end if;
 if not public.m612_preferences(u,false,null,true,'openai:gpt-4o') then raise exception 'command preference';end if;
 if (select selected_model from public.credentials where user_id=u and provider='openai') is distinct from 'gpt-4o' or (select preferred_model from public.user_settings where user_id=u) is distinct from 'openai:gpt-4o' then raise exception 'command not synced';end if;
 if public.m612_preferences(u,true,'guild',true,'openai:gpt-5.5') or (select preferred_funding from public.user_settings where user_id=u) is distinct from 'personal' then raise exception 'unavailable command partially applied';end if;
 update public.credentials set nonce=n2 where user_id=u and provider='openai';
 if (select available_models from public.credentials where user_id=u and provider='openai') is not null or public.m6122_discovery('user',u,'openai',n,array['gpt-4o']) then raise exception 'stale revision';end if;
 if (select preferred_model from public.user_settings where user_id=u) is distinct from 'openai:gpt-4o' then raise exception 'replacement switched default';end if;
 delete from public.credentials where user_id=u and provider='openai';
 if (select preferred_model from public.user_settings where user_id=u) is not null or (select selected_model from public.credentials where user_id=u and provider='anthropic') is distinct from 'claude-haiku-5-5' then raise exception 'delete default or other selection';end if;
 if has_function_privilege('anon','public.m6122_select(text,text,text,text)','EXECUTE') or has_function_privilege('authenticated','public.m6122_discovery(text,text,text,bytea,text[])','EXECUTE') then raise exception 'public ACL';end if;
end $$;
rollback;
