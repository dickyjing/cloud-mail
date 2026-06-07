import orm from '../entity/orm';
import verifyRecord from '../entity/verify-record';
import { eq, sql, and } from 'drizzle-orm';
import dayjs from 'dayjs';
import reqUtils from '../utils/req-utils';
import { verifyRecordType } from '../const/entity-const';

const verifyRecordService = {

	async selectListByIP(c) {
		const ip = reqUtils.getIp(c)
		return orm(c).select().from(verifyRecord).where(eq(verifyRecord.ip, ip)).all();
	},

	async clearRecord(c) {
		await orm(c).delete(verifyRecord).run();
	},

	async isOpenVerify(c, threshold, type) {
		const ip = reqUtils.getIp(c);
		const row = await orm(c).select().from(verifyRecord)
			.where(and(eq(verifyRecord.ip, ip), eq(verifyRecord.type, type))).get();
		return row ? row.count >= threshold : false;
	},

	async isOpenRegVerify(c, regVerifyCount) {
		return this.isOpenVerify(c, regVerifyCount, verifyRecordType.REG);
	},

	async isOpenAddVerify(c, addVerifyCount) {
		return this.isOpenVerify(c, addVerifyCount, verifyRecordType.ADD);
	},

	async increaseCount(c, type) {
		const ip = reqUtils.getIp(c);
		const row = await orm(c).select().from(verifyRecord)
			.where(and(eq(verifyRecord.ip, ip), eq(verifyRecord.type, type))).get();
		const now = dayjs().format('YYYY-MM-DD HH:mm:ss');

		if (row) {
			return orm(c).update(verifyRecord).set({
				count: sql`${verifyRecord.count}
		+ 1`, updateTime: now
			}).where(and(eq(verifyRecord.ip, ip), eq(verifyRecord.type, type))).returning().get();
		} else {
			return orm(c).insert(verifyRecord).values({ ip, type }).returning().get();
		}
	},

	async increaseRegCount(c) {
		return this.increaseCount(c, verifyRecordType.REG);
	},

	async increaseAddCount(c) {
		return this.increaseCount(c, verifyRecordType.ADD);
	}

};

export default verifyRecordService;
