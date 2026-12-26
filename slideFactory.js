
import { SlideTypes } from './slideTypes.js';
import { ContentTypes } from './contentTypes.js';

const textItem = (name, content = '') => ({ name, content, showAt: 0 });

export const slideFactory = {
		[SlideTypes.TitleAndText]: () => ({ type: SlideTypes.TitleAndText, data: [textItem(ContentTypes.TITLE), textItem(ContentTypes.TEXT)] }),
		[SlideTypes.BulletList]: () => ({ type: SlideTypes.BulletList, data: [textItem(ContentTypes.HEADING), textItem(ContentTypes.BULLET)] }),
		[SlideTypes.TwoColumnText]: () => ({ type: SlideTypes.TwoColumnText, data: [textItem(ContentTypes.LEFT), textItem(ContentTypes.RIGHT)] }),
		[SlideTypes.Quote]: () => ({ type: SlideTypes.Quote, data: [textItem(ContentTypes.QUOTE), textItem(ContentTypes.AUTHOR)] }),
		[SlideTypes.ImageSlide]: () => ({ type: SlideTypes.ImageSlide, data: [textItem(ContentTypes.IMAGE)] }),
		[SlideTypes.ImageWithText]: () => ({ type: SlideTypes.ImageWithText, data: [textItem(ContentTypes.TITLE), textItem(ContentTypes.IMAGE), textItem(ContentTypes.CAPTION)] }),
		[SlideTypes.ImageAndBullets]: () => ({ type: SlideTypes.ImageAndBullets, data: [textItem(ContentTypes.IMAGE), textItem(ContentTypes.BULLET)] }),
		[SlideTypes.Table]: () => ({ type: SlideTypes.Table, data: [{ name: ContentTypes.TABLE, content: [['Column A', 'Column B'], ['', '']], showAt: 0 }] }),
		[SlideTypes.BarChart]: () => ({ type: SlideTypes.BarChart, data: [{ name: ContentTypes.CHART, content: [{ label: 'A', value: 0 }], showAt: 0 }] }),
		[SlideTypes.ProgressBar]: () => ({ type: SlideTypes.ProgressBar, data: [{ name: ContentTypes.PROGRESS, content: { label: 'Progress', value: 0 }, showAt: 0 }] }),
		[SlideTypes.IconGrid]: () => ({ type: SlideTypes.IconGrid, columns: 2, data: [{ name: ContentTypes.ITEM, content: { icon: '🧠', text: '' }, showAt: 0 }, { name: ContentTypes.ITEM, content: { icon: '📘', text: '' }, showAt: 0 }] }),
		[SlideTypes.ImageGrid]: () => ({ type: SlideTypes.ImageGrid, columns: 2, data: [{ name: ContentTypes.ITEM, content: { image: '', caption: '' }, showAt: 0 }, { name: ContentTypes.ITEM, content: { image: '', caption: '' }, showAt: 0 }] }),
		[SlideTypes.Eq]: () => ({ type: SlideTypes.Eq, data: [] }),
		[SlideTypes.NarrationSlide]: () => ({ type: SlideTypes.NarrationSlide, data: [textItem(ContentTypes.TITLE), textItem(ContentTypes.PARA)] })
	};
