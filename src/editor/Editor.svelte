
<script>
	import Nav from './components/Nav.svelte';
	import Slides from './slides/Slides.svelte';
	import SlideSideBar from './slideSideBar/SlideSideBar.svelte';
	import RightBar from './rightBar/RightBar.svelte';
	import { slideFactory } from '../../core/index.js';

	export let deck = { slides: [] };
	export let currentSlideIndex = -1;
	export let onExport = () => {};
	// const contentPath = '/home/bilal-tariq/00--TALEEM/taleem-editor/content/images';
	export let imagesList = async () => [];

	let editorFocus = 'center';
	let leftRegion;
	let centerRegion;
	let rightRegion;

	function setFocus(area) {
		editorFocus = area;
	}

	function focusRegion(area) {
		const regions = { left: leftRegion, center: centerRegion, right: rightRegion };
		regions[area]?.focus();
		setFocus(area);
	}

function handleKeydown(event) {
	if (!event.altKey || event.ctrlKey || event.shiftKey) return;
	const areas = { '1': 'left', '2': 'center', '3': 'right' };
	const area = areas[event.key];
	if (!area) return;
	event.preventDefault();
	focusRegion(area);
}

	function addSlide(type) {
		const factory = slideFactory[type];
		if (!factory) return;
		const slides = [...(deck.slides ?? [])];
		const insertAt = currentSlideIndex < 0 ? slides.length : currentSlideIndex + 1;
		slides.splice(insertAt, 0, factory());
		deck = { ...deck, slides };
		currentSlideIndex = insertAt;
		setFocus('center');
	}

	function downloadDeck() {
		const blob = new Blob([JSON.stringify(deck, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = url;
		link.download = `${deck.name || 'presentation'}.taleem`;
		link.click();
		URL.revokeObjectURL(url);
	}

	async function saveDeck() {
		try {
			localStorage.setItem(`taleem-deck-${deck.slug || deck.name || 'untitled'}`, JSON.stringify(deck));
			await onExport(deck);
			console.log('Deck saved');
		} catch (error) {
			console.error('Save failed:', error);
		}
	}
</script>
<svelte:window on:keydown={handleKeydown} />

<div class="editor">
	<Nav add={addSlide} onDownload={downloadDeck} onSave={saveDeck} />

	<div class="editor-workspace">
		<!-- LEFT: Slide thumbnails -->
		<div
			bind:this={leftRegion}
			class="region left"
			class:focused={editorFocus === 'left'}
			role="region"
			aria-label="Slide sidebar"
			tabindex="0"
			on:click={() => setFocus('left')}
			on:focusin={() => setFocus('left')}
		>
			<SlideSideBar bind:deck bind:currentSlideIndex {imagesList}/>
		</div>

		<!-- CENTER: Slide editor and preview -->
		<div
			bind:this={centerRegion}
			class="region center"
			class:focused={editorFocus === 'center'}
			role="region"
			aria-label="Slide workspace"
			tabindex="0"
			on:click={() => setFocus('center')}
			on:focusin={() => setFocus('center')}
		>
			<Slides bind:deck bind:currentSlideIndex {imagesList}/>
		</div>

		<!-- RIGHT: Properties and settings -->
		<div
			bind:this={rightRegion}
			class="region right"
			class:focused={editorFocus === 'right'}
			role="region"
			aria-label="Right sidebar"
			tabindex="0"
			on:click={() => setFocus('right')}
			on:focusin={() => setFocus('right')}
		>
			<RightBar bind:deck {imagesList}/>
		</div>
	</div>

	<div class="focus-indicator">Focus: {editorFocus}</div>
</div>

<style>
	.editor { width:100%; min-height:100vh; margin:0; padding:0; box-sizing:border-box; background:#171717; color:#e5e5e5; font-family:system-ui,sans-serif; display:flex; flex-direction:column; }
	.editor-workspace { display:grid; grid-template-columns:220px minmax(0,1fr) 280px; flex:1; min-height:0; }
	.region { min-width:0; min-height:0; box-sizing:border-box; outline:none; border:1px solid transparent; }
	.region.left { border-right-color:#333; }
	.region.right { border-left-color:#333; }
	.region.focused { border-color:rgba(96,165,250,.45); box-shadow:inset 0 0 0 1px rgba(96,165,250,.12); }
	.focus-indicator { position:fixed; bottom:8px; left:50%; transform:translateX(-50%); background:#292929; color:#aaa; padding:5px 12px; border-radius:5px; font-size:11px; pointer-events:none; z-index:100; }
</style>
