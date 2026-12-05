begin;
select pg_catalog.pg_advisory_xact_lock(410042,4);
alter table public.credentials
 add column available_models text[] check(available_models is null or (cardinality(available_models)<=100 and array_position(available_models,null) is null)),
 add column models_checked_at timestamptz,
 add column selected_model text check(selected_model is null or (length(selected_model)<=100 and selected_model ~ '^[a-z0-9.-]+$')),
 add constraint credential_discovery_pair check((available_models is null)=(models_checked_at is null));
-- Preserve existing default, never infer a model from historical usage.
update public.credentials c set selected_model=split_part(u.preferred_model,':',2)
 from public.user_settings u where c.user_id=u.user_id and split_part(u.preferred_model,':',1)=c.provider;
-- Cached discovery is tied to the exact encrypted credential revision.
create function public.m6122_discovery(p_scope text,p_owner text,p_provider text,p_nonce bytea,p_models text[]) returns boolean language plpgsql security invoker set search_path='' as $$
begin
 if p_scope is null or p_scope not in ('user','guild') or p_owner is null or p_provider is null or p_provider not in ('openai','anthropic') or p_nonce is null or p_models is null or cardinality(p_models)>100 or exists(select 1 from unnest(p_models) m where not public.m6_model_valid(p_provider,m)) then return false; end if;
 update public.credentials set available_models=p_models,models_checked_at=clock_timestamp()
 where provider=p_provider and nonce=p_nonce and ((p_scope='user' and user_id=p_owner) or (p_scope='guild' and guild_id=p_owner));
 return found;
end $$;
-- Old dashboard replacements must not leave a stale discovery snapshot.
create function public.m6122_invalidate_discovery() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if new.nonce is distinct from old.nonce and new.models_checked_at is not distinct from old.models_checked_at then
  new.available_models:=null;new.models_checked_at:=null;
 end if;
 return new;
end $$;
create trigger credential_discovery_revision before update on public.credentials for each row execute function public.m6122_invalidate_discovery();
-- Single authoritative default lives in user_settings; each credential remembers its own selection.
create function public.m6122_select(p_user text,p_provider text,p_action text,p_model text) returns boolean language plpgsql security invoker set search_path='' as $$
declare c public.credentials%rowtype; chosen text; pref text;
begin
 perform pg_catalog.pg_advisory_xact_lock(410042,4);
 if p_user is null or p_user !~ '^[0-9]{1,20}$' or p_provider is null or p_provider not in ('openai','anthropic') or p_action is null or p_action not in ('select','default','clear') then return false; end if;
 if p_action='clear' then
  update public.user_settings set preferred_model=null where user_id=p_user and split_part(preferred_model,':',1)=p_provider;
  return true;
 end if;
 select * into c from public.credentials where user_id=p_user and provider=p_provider for update;
 if not found then return false; end if;
 chosen:=case when p_action='default' then c.selected_model else p_model end;
 if not public.m6_model_valid(p_provider,chosen) or not coalesce(chosen=any(c.available_models),false) then return false;end if;
 select preferred_model into pref from public.user_settings where user_id=p_user;
 update public.credentials set selected_model=chosen where id=c.id;
 if p_action='default' or split_part(pref,':',1)=p_provider then
  update public.user_settings set preferred_model=p_provider||':'||chosen where user_id=p_user;
 end if;
 return true;
end $$;
-- /preferences model updates both the card selection and the single default atomically.
create or replace function public.m612_preferences(p_user text,p_set_funding boolean,p_funding text,p_set_model boolean,p_model text) returns boolean language plpgsql security invoker set search_path='' as $$
begin
 perform pg_catalog.pg_advisory_xact_lock(410042,4);
 if p_user is null or p_user !~ '^[0-9]{1,20}$' or p_set_funding is null or p_set_model is null or not (p_set_funding or p_set_model) then raise exception 'Invalid preference'; end if;
 if p_set_funding and p_funding is not null and p_funding not in ('personal','guild') then raise exception 'Invalid funding'; end if;
 if p_set_model and p_model is not null then
  if p_model<>(split_part(p_model,':',1)||':'||split_part(p_model,':',2)) or not public.m6122_select(p_user,split_part(p_model,':',1),'select',split_part(p_model,':',2)) then return false; end if;
 end if;
 insert into public.user_settings(user_id) values(p_user) on conflict do nothing;
 update public.user_settings set preferred_funding=case when p_set_funding then p_funding else preferred_funding end,preferred_model=case when p_set_model then p_model else preferred_model end where user_id=p_user;
 return true;
end $$;
create function public.m6122_clear_deleted_default() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if old.user_id is not null then update public.user_settings set preferred_model=null where user_id=old.user_id and split_part(preferred_model,':',1)=old.provider; end if;
 return old;
end $$;
create trigger credential_deleted_default after delete on public.credentials for each row execute function public.m6122_clear_deleted_default();
revoke all on function public.m6122_discovery(text,text,text,bytea,text[]),public.m6122_select(text,text,text,text),public.m6122_invalidate_discovery(),public.m6122_clear_deleted_default() from public,anon,authenticated;
grant execute on function public.m6122_discovery(text,text,text,bytea,text[]),public.m6122_select(text,text,text,text),public.m6122_invalidate_discovery(),public.m6122_clear_deleted_default() to service_role;
notify pgrst,'reload schema';
commit;
