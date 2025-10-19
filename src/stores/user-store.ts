import { defineStore } from 'pinia';
import { TUser } from 'src/types/CustomTypes';
import { LocalStorage } from 'quasar';

export const useUserStore = defineStore('user', {
  state: () => ({
    user: (LocalStorage.getItem('userStore') || {}) as TUser,
    // user: {
    //   id: 'string',
    //   userName: 'string',
    //   userCompleteName: 'string',
    //   userPassword: 'string',
    //   userEmail: 'string',
    //   createdAt: 'string',
    //   updatedAt: 'string',
    //   userType: 2,
    //   userState: 'string',
    // } as TUser,
    isLoggedIn: (LocalStorage.getItem('isLoggedIn') || false) as boolean,
  }),
  getters: {
    getuser: (state) => state.user,
    checkLogin: (state) => state.isLoggedIn,
  },
  actions: {
    setType(type: number) {
      this.user.userType = type;
    },
    // setUser(userInput: TUser) {
    //   this.user = userInput;
    // },
    setUser(userInput: TUser) {
      LocalStorage.set('userStore', userInput);
      this.user = userInput;
    },
    setLogin(loginState: boolean) {
      LocalStorage.set('isLoggedIn', loginState);
      this.isLoggedIn = loginState;
    },
  },
});
