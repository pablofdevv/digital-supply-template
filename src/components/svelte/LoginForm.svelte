<script lang="ts">
  import { onMount } from 'svelte';
  import { firebaseConfigured, getSession, setSession, signInDemo, signInWithGoogle, type SessionUser } from '@/lib/auth';

  interface Props {
    googleLabel: string;
    demoNotice: string;
    demoAction: string;
    signedInLabel: string;
    signOutLabel: string;
  }
  let { googleLabel, demoNotice, demoAction, signedInLabel, signOutLabel }: Props = $props();

  let user = $state<SessionUser | null>(null);
  let error = $state('');
  const configured = firebaseConfigured();

  onMount(() => {
    user = getSession();
  });

  const google = async () => {
    error = '';
    try {
      user = await signInWithGoogle();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    }
  };
  const demo = () => (user = signInDemo());
  const signOut = () => {
    setSession(null);
    user = null;
  };
</script>

<div class="form">
  {#if user}
    <p>{signedInLabel} <strong>{user.email}</strong></p>
    <button class="btn" type="button" onclick={signOut}>{signOutLabel}</button>
  {:else if configured}
    <button class="btn btn--primary" type="button" onclick={google}>{googleLabel}</button>
  {:else}
    <p class="notice">{demoNotice}</p>
    <button class="btn btn--primary" type="button" onclick={demo}>{demoAction}</button>
  {/if}
  {#if error}<p class="notice" role="alert">{error}</p>{/if}
</div>
