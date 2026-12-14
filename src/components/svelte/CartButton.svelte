<script lang="ts">
  import { cartCount, cartOpen } from '@/lib/cart';

  let { label }: { label: string } = $props();
</script>

<button class="btn cart-trigger" type="button" onclick={() => cartOpen.set(true)} aria-haspopup="dialog">
  {label}
  {#if $cartCount > 0}<span class="badge" aria-label={`${$cartCount}`}>{$cartCount}</span>{/if}
</button>
