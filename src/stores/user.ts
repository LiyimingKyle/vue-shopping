import { defineStore } from 'pinia'

import { getInfo, setInfo } from '@/utils/storage.ts'
import type { User } from '@/module/modules.ts'

export const useUserStore = defineStore('user', {
    state: () => ({
      userInfo: getInfo() ? getInfo() : { userId: '', token: '' }
    }),
    actions: {
      setUserInfo(userInfo: User) {
        this.$state.userInfo = userInfo
        setInfo(userInfo)
      },
      logout() {
        this.setUserInfo({ userId: '', token: '' })
      }
    }
  }
)
