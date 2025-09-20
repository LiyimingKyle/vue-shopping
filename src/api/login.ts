import request from '@/utils/request.js'
import router from '@/router'
import { useRoute } from 'vue-router'
import { ref, toRefs, reactive } from 'vue'
import { Toast } from 'vant'
import { useUserStore } from '@/stores/user.ts'

const totalSecond = 60
const route = useRoute()
export function usePic() {
  const picState = reactive({
    picUrl: '',
    picKey: '',
    picCode: ''
  })
  const phoState = reactive({
    mobile: '',
    msgCode: ''
  })
  const { mobile, msgCode } = toRefs(phoState)
  const { picUrl, picKey, picCode } = toRefs(picState)
  const currentSecond = ref(totalSecond)
  const timer = ref()

  async function getPicCode() {
    const { data: { base64, key } } = await request.get('/captcha/image')
    picKey.value = key
    picUrl.value = base64
  }

  function validFn() {
    const phoneReg = /^1[3-9]\d{9}$/
    if (!phoneReg.test(mobile.value)) {
      Toast('手机号格式不正确')
      return false
    }
    const picReg = /^[a-zA-Z0-9]{4,5}$/
    if (!picReg.test(picCode.value)) {
      Toast('图形验证码格式不正确')
      return false
    }
    return true
  }

  async function getMsgCode() {
    if (!validFn()) {
      return
    }
    if (!timer.value && currentSecond.value === totalSecond) {
      const res = await request.post('/captcha/sendSmsCaptcha', {
        form: {
          picCode: picCode.value,
          picKey: picKey.value,
          mobile: mobile.value
        }
      })
      currentSecond.value = totalSecond
      timer.value = setInterval(() => {
        currentSecond.value--
        if (currentSecond.value === 0) {
          clearInterval(timer.value)
          timer.value = null
          currentSecond.value = totalSecond
        }
      }, 1000)
      console.log(res)
      Toast('验证码已发送')
      return res
    }
  }

  async function login() {
    if (!validFn()) {
      return
    }
    if (!/^\d{6}$/.test(msgCode.value)) {
      Toast('请输入正确的手机验证码')
      return
    }
    try {
      const res = await request.post('/passport/login',
        {
          form: {
            isParty: false,
            partyData: {},
            mobile: mobile.value,
            smsCode: msgCode.value,
            platform: 'web'
          }
        }
      )
      console.log(res)
      useUserStore().setUserInfo(res.data)
      await router.push('/')
      Toast('登录成功')
      const url = route.query.backUrl ? (route.query.backUrl as string) : '/'
      await router.replace(url)
    } catch (err) {
      console.error('登录失败', err)
    }
  }

  return { picUrl, picCode, getPicCode, getMsgCode, mobile, msgCode, currentSecond, login }
}
