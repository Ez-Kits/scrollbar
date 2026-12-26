import type { HTMLAttributes, PropType } from "vue";

export interface AxisScrollBarProps {
	container?: HTMLElement;
	shouldAttachScrollBarStateToContainer?: boolean;
	getElementsToAttachScrollBarStateTo?: () => Iterable<
		HTMLElement | null | undefined
	>;
	trackProps?: HTMLAttributes;
	thumbProps?: HTMLAttributes;
}

export function axisScrollBarProps() {
	return {
		container: {
			type: Object as PropType<HTMLElement | null>,
			required: false,
		},
		shouldAttachScrollBarStateToContainer: {
			type: Boolean as PropType<boolean>,
			required: false,
			// Without this, Vue turns a missing boolean prop into false.
			default: undefined,
		},
		getElementsToAttachScrollBarStateTo: {
			type: Function as PropType<
				() => Iterable<HTMLElement | null | undefined>
			>,
			required: false,
		},
		trackProps: {
			type: Object as PropType<HTMLAttributes>,
			required: false,
		},
		thumbProps: {
			type: Object as PropType<HTMLAttributes>,
			required: false,
		},
	};
}
