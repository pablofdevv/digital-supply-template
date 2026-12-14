<script lang="ts">
  import { cart, cartOpen, cartTotal, removeFromCart, updateQuantity } from '@/lib/cart';
  import { formatMoney } from '@/lib/money';
  import type { Locale } from '@/config/site';

  interface Props {
    title: string;
    emptyLabel: string;
    totalLabel: string;
    checkoutLabel: string;
    removeLabel: string;
    closeLabel: string;
    locale: Locale;
    checkoutHref: string;
  }
  let { title, emptyLabel, totalLabel, checkoutLabel, removeLabel, closeLabel, locale, checkoutHref }: Props = $props();

  const close = () => cartOpen.set(false);
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
</script>

<svelte:window onkeydown={onKey} />

{#if $cartOpen}
  <div class="cart-backdrop" role="presentation" onclick={close}></div>
  <aside class="cart-panel" role="dialog" aria-modal="true" aria-label={title}>
    <div class="cart-panel__head">
      <h2>{title}</h2>
      <button class="btn" type="button" onclick={close}>{closeLabel}</button>
    </div>
    <div class="cart-panel__lines">
      {#if $cart.length === 0}
        <p class="muted">{emptyLabel}</p>
      {:else}
        {#each $cart as line (line.variantId)}
          <div class="line">
            <div class="line__row"><strong>{line.name}</strong><span>{formatMoney(line.priceCents * line.quantity, locale)}</span></div>
            <span class="muted">{line.variantName}</span>
            <div class="line__row">
              <span class="line__qty">
                <button type="button" aria-label="−" onclick={() => updateQuantity(line.variantId, line.quantity - 1)}>−</button>
                {line.quantity}
                <button type="button" aria-label="+" onclick={() => updateQuantity(line.variantId, line.quantity + 1)}>+</button>
              </span>
              <button class="line__remove" type="button" onclick={() => removeFromCart(line.variantId)}>{removeLabel}</button>
            </div>
          </div>
        {/each}
      {/if}
    </div>
    {#if $cart.length > 0}
      <div class="cart-panel__foot">
        <div class="cart-panel__total"><span>{totalLabel}</span><span>{formatMoney($cartTotal, locale)}</span></div>
        <a class="btn btn--primary btn--block" href={checkoutHref}>{checkoutLabel}</a>
      </div>
    {/if}
  </aside>
{/if}
