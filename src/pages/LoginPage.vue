<template>
  <q-page class="window-height window-width row justify-center items-center"
    style="background: linear-gradient(#2077cf, #2077cf);">
    <div class="column q-pa-lg">
      <div class="row">
        <q-card square class="shadow-24" style="width:400px;height:540px;">
          <q-card-section style="background-color: #2077cf;">
            <h4 class="text-h5 text-white q-my-md">Login</h4>
          </q-card-section>
          <q-card-section>
            <q-form @submit="login">
              <q-input v-model="userNameInput" label="Nombre de Usuario" type="text" class="q-mb-md" clearable>
                <template v-slot:prepend>
                  <q-icon name="person" />
                </template>
              </q-input>
              <q-input v-model="passwordInput" label="Contraseña" type="password" class="q-mb-md" clearable>
                <template v-slot:prepend>
                  <q-icon name="lock" />
                </template>
              </q-input>
              <q-btn type="submit" label="Iniciar Sesión" color="primary" class="full-width" />
            </q-form>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>



<script lang="ts" setup>
// import ExplorerComponent from 'components/ExplorerComponent.vue'

import { api } from 'src/boot/axios';
import { ref } from 'vue';

import { useUserStore } from 'src/stores/user-store';
import { useRouter } from 'vue-router';

const router = useRouter()


const userNameInput = ref<string>('')
const passwordInput = ref<string>('')

const userStore = useUserStore();

const login = () => {
  api.post('/api/user/login', {
    'userName': userNameInput.value,
    'userPassword': passwordInput.value
  })
    .then((response) => {
      //fileExplorerData.value = response.data.codefiles

      router.push('/explorer/')
      console.log(response.data)

      userStore.setUser(response.data)

      userStore.setLogin(true)

    })
    .catch(() => {
      console.log('error')
    })
}

</script>
