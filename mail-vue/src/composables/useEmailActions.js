import { reactive } from 'vue';
import { useEmailStore } from "@/store/email.js";
import router from "@/router/index.js";

export function useJumpContent(options = {}) {
	const emailStore = useEmailStore();
	const {
		delType = 'logic',
		showUnread = false,
		showStar = true,
		showReply = true,
		routeName = '/message'
	} = options;

	return function jumpContent(email) {
		emailStore.contentData.email = email;
		emailStore.contentData.delType = delType;
		if (showUnread) emailStore.contentData.showUnread = true;
		emailStore.contentData.showStar = showStar;
		emailStore.contentData.showReply = showReply;
		router.push(routeName);
	};
}

export function useStarCallbacks() {
	const emailStore = useEmailStore();

	function addStar(email) {
		emailStore.starScroll?.addItem(email);
	}

	function cancelStar(email) {
		emailStore.starScroll?.deleteEmail([email.emailId]);
	}

	return { addStar, cancelStar };
}

export function useTimeSort(scrollRef) {
	const params = reactive({ timeSort: 0 });

	function changeTimeSort() {
		params.timeSort = params.timeSort ? 0 : 1;
		scrollRef.value.refreshList();
	}

	return { params, changeTimeSort };
}
