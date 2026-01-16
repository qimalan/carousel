import {
	type CSSProperties,
	type MouseEvent,
	type ReactNode,
	type TouchEvent,
	useRef,
	useState,
} from "react";

export interface CarouselItem {
	id?: string | number;
	image?: string;
	content?: ReactNode;
	title?: string;
}

export interface CarouselProps {
	items?: CarouselItem[];
	showIndicators?: boolean;
	showArrows?: boolean;
	className?: string;
}

interface CarouselState {
	index: number;
	offset: number;
	animate: boolean;
}

const CONTAINER_BASE =
	"relative w-full overflow-hidden select-none group bg-gray-100 rounded-xl shadow-lg touch-pan-y";
const SLIDE_BASE = "min-w-full w-full h-full relative shrink-0";
const ARROW_BASE =
	"absolute top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/30 backdrop-blur-sm text-white hover:bg-white hover:text-gray-900 transition-all duration-200 shadow-sm disabled:opacity-50 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer";
const CONTENT_OVERLAY =
	"absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent text-white pt-12";

function Carousel({
	items = [],
	showIndicators = true,
	showArrows = true,
	className = "",
}: CarouselProps) {
	const [state, setState] = useState<CarouselState>({
		index: 1,
		offset: 0,
		animate: false,
	});
	const dragStartX = useRef<number | null>(null);
	const containerClasses = `${CONTAINER_BASE} ${className}`.trim();

	if (!items.length) return null;

	if (items.length === 1) {
		const item = items[0];
		return (
			<div className={`${containerClasses} h-64 md:h-96`}>
				<div className="flex h-full w-full">
					<div className={SLIDE_BASE}>
						{item.image && (
							<img
								src={item.image}
								alt={item.title || ""}
								draggable={false}
								className="w-full h-full object-cover pointer-events-none"
							/>
						)}
						{item.content && (
							<div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-black/70 to-transparent text-white">
								{item.content}
							</div>
						)}
					</div>
				</div>
			</div>
		);
	}

	const extendedItems: CarouselItem[] = [
		items[items.length - 1],
		...items,
		items[0],
	];
	const displayIndex = (state.index - 1 + items.length) % items.length;

	const updateState = (idx: number, anim: boolean, off: number = 0) => {
		setState({ index: idx, animate: anim, offset: off });
	};

	const handleJump = (step: number, e?: MouseEvent) => {
		e?.stopPropagation();
		updateState(state.index + step, true);
	};

	const onTransitionEnd = () => {
		if (state.index === 0) {
			updateState(items.length, false);
		} else if (state.index === extendedItems.length - 1) {
			updateState(1, false);
		}
	};

	const onStart = (x: number) => {
		dragStartX.current = x;
		const current = state.index;
		const fixed =
			current === 0
				? items.length
				: current === extendedItems.length - 1
					? 1
					: current;

		updateState(fixed, false, 0);
	};

	const onMove = (x: number) => {
		if (dragStartX.current === null) return;
		updateState(state.index, false, x - dragStartX.current);
	};

	const onEnd = (e: MouseEvent<HTMLElement> | TouchEvent<HTMLElement>) => {
		if (dragStartX.current === null) return;
		dragStartX.current = null;

		const threshold = e.currentTarget.offsetWidth * 0.15;

		if (state.offset < -threshold) {
			handleJump(1);
		} else if (state.offset > threshold) {
			handleJump(-1);
		} else {
			updateState(state.index, true);
		}
	};

	return (
		<section
			aria-roledescription="carousel"
			aria-label="主要产品展示"
			className={`${containerClasses} h-64 md:h-96`}
			onTouchStart={(e) => onStart(e.touches[0].clientX)}
			onTouchMove={(e) => onMove(e.touches[0].clientX)}
			onTouchEnd={onEnd}
			onMouseDown={(e) => onStart(e.clientX)}
			onMouseMove={(e) => e.buttons === 1 && onMove(e.clientX)}
			onMouseUp={onEnd}
			onMouseLeave={(e) => dragStartX.current !== null && onEnd(e)}
		>
			<div
				className="flex h-full w-full will-change-transform"
				onTransitionEnd={onTransitionEnd}
				style={
					{
						transform: `translateX(calc(-${state.index * 100}% + ${state.offset}px))`,
						transition: state.animate
							? "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)"
							: "none",
						cursor: dragStartX.current ? "grabbing" : "grab",
					} as CSSProperties
				}
			>
				{extendedItems.map((item, i) => (
					<div key={item.id ? `${item.id}-${i}` : i} className={SLIDE_BASE}>
						{item.image && (
							<img
								src={item.image}
								alt={item.title || ""}
								draggable={false}
								className="w-full h-full object-cover pointer-events-none"
							/>
						)}
						{item.content && (
							<div className={CONTENT_OVERLAY}>{item.content}</div>
						)}
					</div>
				))}
			</div>

			{showArrows && (
				<>
					<button
						className={`${ARROW_BASE} left-3`}
						onClick={(e) => handleJump(-1, e)}
						type="button"
						aria-label="Previous slide"
					>
						{"<"}
					</button>
					<button
						className={`${ARROW_BASE} right-3`}
						onClick={(e) => handleJump(1, e)}
						type="button"
						aria-label="Next slide"
					>
						{">"}
					</button>
				</>
			)}

			{showIndicators && (
				<div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10 p-2 rounded-full">
					{items.map((_, i) => (
						<button
							key={i}
							type="button"
							className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
								i === displayIndex
									? "bg-white w-6 opacity-100"
									: "bg-white/50 hover:bg-white/80"
							}`}
							onClick={(e) => {
								e.stopPropagation();
								updateState(i + 1, true);
							}}
							aria-label={`Go to slide ${i + 1}`}
						/>
					))}
				</div>
			)}

			<div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white text-xs font-medium px-2.5 py-1 rounded-full border border-white/10 shadow-sm z-10 pointer-events-none">
				{displayIndex + 1} / {items.length}
			</div>
		</section>
	);
}

export default Carousel;
