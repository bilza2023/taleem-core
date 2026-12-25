
<script>
  import { createEventDispatcher } from 'svelte';
  import { ContentTypes } from '../../../../core/contentTypes.js';

  const dispatch = createEventDispatcher();

  export let slide = {};

  $: data = Array.isArray(slide?.data) ? slide.data : [];
  $: tableIndex = data.findIndex(item => item?.name === ContentTypes.TABLE);
  $: tableItem = data[tableIndex];
  $: table = Array.isArray(tableItem?.content) ? tableItem.content : [];
  $: columnCount = Math.max(0, ...table.map(row => Array.isArray(row) ? row.length : 0));

  function emitTable(updatedTable) {
    if (!slide || tableIndex < 0) return;

    const updatedData = data.map((item, index) =>
      index === tableIndex ? { ...item, content: updatedTable } : item
    );

    dispatch('update', { ...slide, data: updatedData });
  }

  function updateCell(rowIndex, colIndex, value) {
    if (!Array.isArray(table[rowIndex])) return;

    const updatedTable = table.map((row, r) =>
      r === rowIndex
        ? row.map((cell, c) => c === colIndex ? value : cell)
        : [...row]
    );

    emitTable(updatedTable);
  }

  function addRow() {
    const columns = columnCount || 2;
    emitTable([...table.map(row => [...row]), Array(columns).fill('')]);
  }

  function deleteRow(index) {
    if (table.length <= 1) return;
    emitTable(table.filter((_, i) => i !== index).map(row => [...row]));
  }

  function addColumn() {
    if (!columnCount) return;
    emitTable(table.map(row => [...row, '']));
  }

  function deleteColumn(index) {
    if (columnCount <= 1) return;

    emitTable(table.map(row => row.filter((_, i) => i !== index)));
  }
</script>

{#if tableItem}
  <div class="table-editor">
    <div class="toolbar">
      <button type="button" on:click={addRow}>+ Row</button>
      <button type="button" on:click={addColumn} disabled={!columnCount}>+ Column</button>
    </div>

    {#if table.length > 0 && columnCount > 0}
      <div class="table-wrapper">
        <table>
          <tbody>
            {#each table as row, r}
              <tr>
                {#each row as cell, c}
                  <td>
                    <input
                      aria-label={`Row ${r + 1}, column ${c + 1}`}
                      value={cell ?? ''}
                      on:input={event => updateCell(r, c, event.currentTarget.value)}
                    />
                  </td>
                {/each}
                <td class="action">
                  <button
                    type="button"
                    title="Delete row"
                    disabled={table.length <= 1}
                    on:click={() => deleteRow(r)}
                  >×</button>
                </td>
              </tr>
            {/each}

            <tr class="column-actions">
              {#each Array(columnCount) as _, c}
                <td class="action">
                  <button
                    type="button"
                    title="Delete column"
                    disabled={columnCount <= 1}
                    on:click={() => deleteColumn(c)}
                  >×</button>
                </td>
              {/each}
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    {:else}
      <div class="empty-state">The table has no rows or columns yet.</div>
    {/if}
  </div>
{:else}
  <div class="empty-state">No table content found in this slide.</div>
{/if}

<style>
  .table-editor{width:100%;display:flex;flex-direction:column;gap:14px}
  .toolbar{display:flex;gap:10px}
  .table-wrapper{width:100%;overflow:auto}
  table{width:100%;border-collapse:collapse}
  td{min-width:80px;border:1px solid var(--theme-border);padding:0}
  input{width:100%;min-width:80px;border:none;padding:10px;box-sizing:border-box;background:transparent;color:var(--theme-text);font:inherit;outline:none}
  input:focus{background:var(--theme-panel)}
  .action{width:42px;min-width:42px;text-align:center}
  button{padding:6px 10px;cursor:pointer;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:4px;color:var(--theme-text)}
  button:disabled{opacity:.35;cursor:not-allowed}
  .empty-state{padding:24px;text-align:center;color:var(--theme-text);opacity:.7;border:1px dashed var(--theme-border);border-radius:6px}
</style>
