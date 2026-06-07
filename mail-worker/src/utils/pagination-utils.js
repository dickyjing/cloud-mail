import { asc, desc } from 'drizzle-orm';

const paginationUtils = {

	parseIntParam(value, defaultValue = 0) {
		const num = Number(value);
		return Number.isNaN(num) ? defaultValue : num;
	},

	clampSize(size, max = 50) {
		size = Number(size);
		return size > max ? max : size;
	},

	defaultCursorId(id, timeSort) {
		if (!id) {
			return timeSort ? 0 : 9999999999;
		}
		return Number(id);
	},

	applyTimeSort(query, column, timeSort) {
		if (timeSort) {
			query.orderBy(asc(column));
		} else {
			query.orderBy(desc(column));
		}
		return query;
	},

	pageOffset(num, size) {
		num = Number(num) || 1;
		size = Number(size);
		return (num - 1) * size;
	}
};

export default paginationUtils;
