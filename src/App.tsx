import type { CarouselItem } from "./components/Carousel";
import Carousel from "./components/Carousel";
import FadeCarousel from "./components/FadeCarousel";

const carouselItems = [
	{
		id: 1,
		image:
			"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
		title: "探索自然之美",
		content: (
			<div>
				<h2 className="text-2xl font-bold mb-2">探索自然之美</h2>
				<p className="text-white/90">
					踏上一段难忘的旅程，发现大自然的壮丽景色
				</p>
			</div>
		),
	},
	{
		id: 2,
		image:
			"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&h=675&fit=crop",
		title: "宁静湖泊",
		content: (
			<div>
				<h2 className="text-2xl font-bold mb-2">宁静湖泊</h2>
				<p className="text-white/90">在清澈的湖水中找到内心的平静</p>
			</div>
		),
	},
	{
		id: 3,
		image:
			"https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=675&fit=crop",
		title: "森林秘境",
		content: (
			<div>
				<h2 className="text-2xl font-bold mb-2">森林秘境</h2>
				<p className="text-white/90">深入古老的森林，探索未知的奇迹</p>
			</div>
		),
	},
	{
		id: 4,
		image:
			"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&h=675&fit=crop",
		title: "雪山之巅",
		content: (
			<div>
				<h2 className="text-2xl font-bold mb-2">雪山之巅</h2>
				<p className="text-white/90">攀登高峰，俯瞰世界的壮丽</p>
			</div>
		),
	},
	{
		id: 5,
		image:
			"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=675&fit=crop",
		title: "阳光沙滩",
		content: (
			<div>
				<h2 className="text-2xl font-bold mb-2">阳光沙滩</h2>
				<p className="text-white/90">感受海风，享受阳光的美好时光</p>
			</div>
		),
	},
] satisfies CarouselItem[];

function App() {
	return (
		<div className="max-w-3xl mx-auto p-4 space-y-8">
			<Carousel items={carouselItems} />
			<FadeCarousel
				items={carouselItems}
				autoPlay={true}
				autoPlayInterval={5000}
			/>
		</div>
	);
}

export default App;
