<!-- Abo-Art wählen (E-87): Monat oder Jahr mit Preis – in der Testphase 0 €. Im Konto und beim Erstellen eines Kontos. -->
<script lang="ts">
  import { ABO, type AboPlan } from "@mrx/shared";
  import Segmented from "../../ui/Segmented.svelte";
  import { T } from "../../texte.ts";

  let { plan = $bindable() }: { plan: AboPlan } = $props();
</script>

<Segmented
  label={T.abo.titel}
  bind:value={plan}
  options={(Object.keys(ABO) as AboPlan[]).map((p) => ({ value: p, label: T.abo.plan[p] }))}
/>
<p><strong>{T.abo.preis[plan](ABO[plan].preis)}</strong></p>
<p class="muted">{T.abo.hinweis}</p>
