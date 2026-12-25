
<script>
	import ImagePicker from '../components/ImagePicker.svelte';

	export let deck;
	export let imagesList = async () => [];

	$: background = deck?.background ?? {
		backgroundColor: '#0c0f18',
		backgroundImage: '',
		backgroundImageOpacity: 0.4
	};

	function updateBackground(property, value) {
		deck = {
			...deck,
			background: {
				...background,
				[property]: value
			}
		};
	}

	function updateOpacity(value) {
		const opacity = Math.max(0, Math.min(100, Number(value) || 0));
		updateBackground('backgroundImageOpacity', opacity / 100);
	}
</script>

<div class="background-panel">
	<div class="section-title">BACKGROUND</div>

	<div class="background-form">
		<div class="field color-field">
			<label for="background-color">Color</label>
			<input
				id="background-color"
				type="color"
				value={background.backgroundColor}
				on:input={(e) => updateBackground('backgroundColor', e.currentTarget.value)}
			/>
		</div>

		<div class="field image-field">
			<label>Image</label>
			<ImagePicker
				{imagesList}
				value={background.backgroundImage}
				onUse={(value) => updateBackground('backgroundImage', value)}
			/>
		</div>

		<div class="field opacity-field">
			<label for="background-opacity">Opacity</label>
			<input
				id="background-opacity"
				type="range"
				min="0"
				max="100"
				value={Math.round(background.backgroundImageOpacity * 100)}
				on:input={(e) => updateOpacity(e.currentTarget.value)}
			/>
			<input
				class="opacity-value"
				type="number"
				min="0"
				max="100"
				value={Math.round(background.backgroundImageOpacity * 100)}
				on:input={(e) => updateOpacity(e.currentTarget.value)}
			/>
			<span>%</span>
		</div>
	</div>
</div>

<style>
	.background-panel { width:100%; padding:16px; box-sizing:border-box; background:#111827; color:#cbd5e1; }
	.section-title { font-size:11px; font-weight:700; letter-spacing:1px; color:#64748b; margin-bottom:12px; }
	.background-form { display:flex; align-items:center; gap:14px; flex-wrap:wrap; }
	.field { display:flex; align-items:center; gap:8px; }
	label { font-size:13px; color:#94a3b8; white-space:nowrap; }
	input { background:#172033; color:#e2e8f0; border:1px solid #35445b; border-radius:5px; }
	.color-field input { width:40px; height:34px; padding:3px; cursor:pointer; }
	.opacity-field { margin-left:auto; }
	.opacity-field input[type="range"] { width:80px; accent-color:#1685ff; }
	.opacity-value { width:48px; height:32px; text-align:center; box-sizing:border-box; }
	@media(max-width:700px) { .opacity-field { margin-left:0; } }
</style>
