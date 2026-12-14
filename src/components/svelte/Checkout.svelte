<script lang="ts">
  import { cart, cartTotal, clearCart } from '@/lib/cart';
  import { formatMoney } from '@/lib/money';
  import type { Locale } from '@/config/site';

  interface Props {
    locale: Locale;
    demoNotice: string;
    emailLabel: string;
    payLabel: string;
    doneLabel: string;
    emptyLabel: string;
    totalLabel: string;
  }
  let { locale, demoNotice, emailLabel, payLabel, doneLabel, emptyLabel, totalLabel }: Props = $props();

  let email = $state('');
  let done = $state(false);

  const submit = (e: SubmitEvent) => {
    e.preventDefault();
    clearCart();
    done = true;
  };
</script>

<p class="notice">{demoNotice}</p>

{#if done}
  <p role="status">{doneLabel}</p>
{:else if $cart.length === 0}
  <p class="muted">{emptyLabel}</p>
{:else}
  <ul class="cart-panel__lines" style="padding:0">
    {#each $cart as line (line.variantId)}
      <li class="line">
        <div class="line__row"><strong>{line.name} × {line.quantity}</strong><span>{formatMoney(line.priceCents * line.quantity, locale)}</span></div>
        <span class="muted">{line.variantName}</span>
      </li>
    {/each}
  </ul>
  <p class="cart-panel__total"><span>{totalLabel}</span><span>{formatMoney($cartTotal, locale)}</span></p>
  <form class="form" onsubmit={submit}>
    <label>
      <span class="sr-only">{emailLabel}</span>
      <input class="input" type="email" required placeholder={emailLabel} bind:value={email} autocomplete="email" />
    </label>
    <button class="btn btn--primary" type="submit">{payLabel}</button>
  </form>
{/if}
