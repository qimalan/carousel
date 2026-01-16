import { type MouseEvent, type ReactNode, useState } from "react";

export interface CarouselItem {
	id?: string | number;
	image?: string;
	content?: ReactNode;
	title?: string;
}

export interface FadeCarouselProps {
	items?: CarouselItem[];
	showIndicators?: boolean;
	showArrows?: boolean;
	className?: string;
}

// 基础样式常量
const CONTAINER_BASE =
	"relative w-full overflow-hidden select-none group bg-gray-100 rounded-xl shadow-lg";
const ITEM_BASE =
	"absolute inset-0 w-full h-full transition-opacity duration-500 ease-in-out";
const ARROW_BASE =
	"absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/30 text-white hover:bg-white hover:text-gray-900 transition-colors duration-200 flex items-center justify-center cursor-pointer z-20 font-bold text-lg select-none";
const CONTENT_OVERLAY =
	"absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent text-white pt-12 z-10";

function FadeCarousel({
	items = [],
	showIndicators = true,
	showArrows = true,
	className = "",
}: FadeCarouselProps) {
	const [currentIndex, setCurrentIndex] = useState(0);

	// 如果没有数据，直接返回 null
	if (!items.length) return null;

	const isSingleItem = items.length === 1;

	// 切换上一张
	const handlePrev = (e?: MouseEvent) => {
		e?.stopPropagation();
		setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
	};

	// 切换下一张
	const handleNext = (e?: MouseEvent) => {
		e?.stopPropagation();
		setCurrentIndex((prev) => (prev + 1) % items.length);
	};

	// 跳转到指定索引
	const handleDotClick = (index: number, e?: MouseEvent) => {
		e?.stopPropagation();
		setCurrentIndex(index);
	};

	return (
		<div className={`${CONTAINER_BASE} ${className} h-64 md:h-96`}>
			{/* 图片/内容区域 */}
			<div className="relative w-full h-full">
				{items.map((item, index) => {
					// 当前项显示(opacity-100)，其他项隐藏(opacity-0)
					const isActive = index === currentIndex;
					return (
						<div
							key={item.id || index}
							className={`${ITEM_BASE} ${
								isActive ? "opacity-100 z-10" : "opacity-0 z-0"
							}`}
							// 当不显示时，禁用鼠标事件，防止点击到隐藏的内容
							style={{ pointerEvents: isActive ? "auto" : "none" }}
						>
							{item.image && (
								<img
									src={item.image}
									alt={item.title || ""}
									draggable={false}
									className="w-full h-full object-cover"
								/>
							)}
							{(item.content || item.title) && (
								<div className={CONTENT_OVERLAY}>
									{item.title && (
										<h3 className="text-lg font-bold">{item.title}</h3>
									)}
									{item.content}
								</div>
							)}
						</div>
					);
				})}
			</div>

			{/* 左右箭头 (只有多于一张图时才显示) */}
			{!isSingleItem && showArrows && (
				<>
					<button
						type="button"
						className={`${ARROW_BASE} left-4`}
						onClick={handlePrev}
						aria-label="Previous"
					>
						{"<"}
					</button>
					<button
						type="button"
						className={`${ARROW_BASE} right-4`}
						onClick={handleNext}
						aria-label="Next"
					>
						{">"}
					</button>
				</>
			)}

			{/* 底部指示点 (只有多于一张图时才显示) */}
			{!isSingleItem && showIndicators && (
				<div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
					{items.map((_, index) => (
						<button
							key={index}
							type="button"
							onClick={(e) => handleDotClick(index, e)}
							className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
								index === currentIndex
									? "bg-white scale-110"
									: "bg-white/50 hover:bg-white/80"
							}`}
							aria-label={`Go to slide ${index + 1}`}
						/>
					))}
				</div>
			)}

			{/* 右上角计数器 */}
			<div className="absolute top-4 right-4 bg-black/40 text-white text-xs px-2 py-1 rounded-md z-20 pointer-events-none">
				{currentIndex + 1} / {items.length}
			</div>
		</div>
	);
}

export default FadeCarousel;
