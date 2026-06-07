import BizError from '../error/biz-error';
import verifyUtils from './verify-utils';
import emailUtils from './email-utils';
import { isDel } from '../const/entity-const';
import { t } from '../i18n/i18n';

const emailValidationUtils = {

	validateEmailFormat(email) {
		if (!verifyUtils.isEmail(email)) {
			throw new BizError(t('notEmail'));
		}
	},

	validateEmailPrefix(email, minEmailPrefix, emailPrefixFilter) {
		if (emailUtils.getName(email).length < minEmailPrefix) {
			throw new BizError(t('minEmailPrefix', { msg: minEmailPrefix }));
		}

		if (emailPrefixFilter.some(content => emailUtils.getName(email).includes(content))) {
			throw new BizError(t('banEmailPrefix'));
		}
	},

	validateEmailDomain(c, email) {
		if (!c.env.domain.includes(emailUtils.getDomain(email))) {
			throw new BizError(t('notEmailDomain'));
		}
	},

	validateEmailLength(email) {
		if (emailUtils.getName(email).length > 64) {
			throw new BizError(t('emailLengthLimit'));
		}
	},

	checkAccountNotRegistered(accountRow) {
		if (accountRow && accountRow.isDel === isDel.DELETE) {
			throw new BizError(t('isDelUser'));
		}

		if (accountRow) {
			throw new BizError(t('isRegAccount'));
		}
	}
};

export default emailValidationUtils;
