<script setup>
/**
 * @typedef {import('../../public/data.mjs').Block} Block
 */

const props = defineProps({
  block: { type: Object, required: true },
});
</script>

<template>
  <p v-if="props.block.k === 'p'">{{ props.block.t }}</p>
  <ul v-else-if="props.block.k === 'ul'">
    <li v-for="item in props.block.items" :key="item">{{ item }}</li>
  </ul>
  <h4 v-else-if="props.block.k === 'h'">{{ props.block.t }}</h4>
  <div v-else-if="props.block.k === 'table'" class="table-wrap">
    <table>
      <thead>
        <tr><th v-for="header in props.block.head" :key="header">{{ header }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in props.block.rows" :key="rowIndex">
          <td v-for="(cell, cellIndex) in row" :key="cellIndex">{{ cell }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p v-else-if="props.block.k === 'warn'" class="note warn-note">{{ props.block.t }}</p>
  <p v-else-if="props.block.k === 'tip'" class="note tip">
    {{ props.block.t }}<span class="from">Dica de {{ props.block.from }}</span>
  </p>
</template>

<style scoped>
.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

th,
td {
  padding: 6px 8px;
  border-bottom: 1px solid var(--pxg-border);
  text-align: left;
  vertical-align: top;
}

th {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--pxg-muted);
  white-space: nowrap;
}

h4 {
  font-size: 0.95rem;
  margin-top: 6px;
  color: var(--pxg-accent);
}

ul {
  list-style: disc;
  padding-left: 20px;
  display: grid;
  gap: 4px;
}

.note {
  padding: 8px 12px;
  border-radius: 10px;
  border-left: 4px solid var(--pxg-accent);
  background: var(--pxg-surface);
}

.note.tip {
  border-left-color: var(--pxg-warn);
}

.note.warn-note {
  border-left-color: var(--pxg-danger);
}

.note .from {
  display: block;
  font-size: 0.8rem;
  color: var(--pxg-muted);
  margin-top: 2px;
}
</style>
