import axios from "axios";
import router from "@/router";
import i18n from "@/i18n/index.js";
import {useSettingStore} from "@/store/setting.js";

function showMsg(message, type = 'error', options = {}) {
    ElMessage({
        message,
        type,
        plain: true,
        grouping: true,
        repeatNum: -4,
        ...options,
    })
}

let http = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL
});

http.interceptors.request.use(config => {
    const { lang } = useSettingStore();
    config.headers.Authorization = `${localStorage.getItem('token')}`
    config.headers['accept-language'] = lang
    return config
})

http.interceptors.response.use((res) => {

        return new Promise((resolve, reject) => {

            const noMsg = res.config.noMsg;
            const data = res.data

            if (noMsg) {

                data.code === 200 ? resolve(data.data) : reject(data)

            } else if (data.code === 401) {
                showMsg(data.message)
                localStorage.removeItem('token')
                router.replace('/login')
                reject(data)
            } else if (data.code === 403) {
                showMsg(data.message, 'warning')
                reject(data)

            } else if (data.code === 502) {
                showMsg(data.message, 'error', { dangerouslyUseHTMLString: true })
                reject(data)
            } else if (data.code !== 200) {
                showMsg(data.message)
                reject(data)
            }
            resolve(data.data)
        })
    },
    (error) => {

        if (error.status === 403) {
            location.reload();
            return;
        }

        const noMsg = error.config.noMsg;

        if (noMsg) {
            return Promise.reject(error)
        } else if (error.message.includes('Network Error')) {
            showMsg(i18n.global.t('networkErrorMsg'))
        } else if (error.code === 'ECONNABORTED') {
            showMsg(i18n.global.t('timeoutErrorMsg'))
        } else if (error.response) {
            showMsg(i18n.global.t('serverBusyErrorMsg'))
        } else {
            showMsg(i18n.global.t('reqFailErrorMsg'))
        }
        return Promise.reject(error)
    })

export default http
