import app from './hono/webs';
import { email } from './email/email';
import userService from './service/user-service';
import verifyRecordService from './service/verify-record-service';
import emailService from './service/email-service';
import kvObjService from './service/kv-obj-service';
import oauthService from "./service/oauth-service";
import analysisService from './service/analysis-service';
export default {
	 async fetch(req, env, ctx) {

		const url = new URL(req.url)

		if (url.pathname.startsWith('/api/')) {
			url.pathname = url.pathname.replace('/api', '')
			req = new Request(url.toString(), req)
			return app.fetch(req, env, ctx);
		}

		 if (['/static/','/attachments/'].some(p => url.pathname.startsWith(p))) {
			 const resp = await kvObjService.toObjResp( { env }, url.pathname.substring(1));
			 if (!resp) {
				 return new Response('Not Found', { status: 404 });
			 }
			 return resp;
		 }

		return env.assets.fetch(req);
	},
	email: email,
	async scheduled(c, env, ctx) {
		const tasks = [];

		if (c.cron === '*/30 * * * *') {
			tasks.push({ name: 'refreshEchartsCache', fn: () => analysisService.refreshEchartsCache({ env }) });
		} else {
			tasks.push(
				{ name: 'clearRecord', fn: () => verifyRecordService.clearRecord({ env }) },
				{ name: 'resetDaySendCount', fn: () => userService.resetDaySendCount({ env }) },
				{ name: 'completeReceiveAll', fn: () => emailService.completeReceiveAll({ env }) },
				{ name: 'clearNoBindOathUser', fn: () => oauthService.clearNoBindOathUser({ env }) },
				{ name: 'refreshEchartsCache', fn: () => analysisService.refreshEchartsCache({ env }) },
			);
		}

		for (const task of tasks) {
			try {
				await task.fn();
			} catch (e) {
				console.error(`Scheduled task "${task.name}" failed:`, e);
			}
		}
	},
};
