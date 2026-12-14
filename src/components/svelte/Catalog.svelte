<script lang="ts">
  interface Item {
    slug: string;
    name: string;
    category: string;
    categoryLabel: string;
    mark: string;
    priceLabel: string;
    inStock: boolean;
    stockLabel: string;
    href: string;
  }
  interface Props {
    items: Item[];
    categories: { id: string; label: string }[];
    searchLabel: string;
    emptyLabel: string;
    fromLabel: string;
  }
  let { items, categories, searchLabel, emptyLabel, fromLabel }: Props = $props();

  let query = $state('');
  let category = $state('all');

  const visible = $derived(
    items.filter(
      (i) =>
        (category === 'all' || i.category === category) &&
        i.name.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
</script>

<div class="controls">
  <input class="input" type="search" placeholder={searchLabel} aria-label={searchLabel} bind:value={query} />
  <div class="chips">
    {#each categories as c (c.id)}
      <button class="chip" type="button" aria-pressed={category === c.id} onclick={() => (category = c.id)}>{c.label}</button>
    {/each}
  </div>
</div>

{#if visible.length === 0}
  <p class="muted">{emptyLabel}</p>
{:else}
  <div class="grid">
    {#each visible as item (item.slug)}
      <a class="card" href={item.href}>
        <div class="cover" aria-hidden="true">{item.mark}</div>
        <div class="card__body">
          <span class="card__kicker">{item.categoryLabel}</span>
          <h3 class="card__title">{item.name}</h3>
          <span class="card__price">{fromLabel} {item.priceLabel}</span>
          <span class="card__stock" class:card__stock--in={item.inStock} class:card__stock--out={!item.inStock}>{item.stockLabel}</span>
        </div>
      </a>
    {/each}
  </div>
{/if}
