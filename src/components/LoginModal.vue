<template>
  <div v-if="open" class="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center" @click.self="close">
    <div class="bg-white w-full sm:w-[92%] sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl relative">
      <button class="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full text-gray-500" @click="close">✕</button>
      <img src="/diginexa-logo.jpg" class="w-16 h-16 rounded-2xl mx-auto mb-3 object-cover shadow" alt="DigiNexa" />
      <h3 class="text-xl font-extrabold text-gray-800 text-center">{{ mode === 'login' ? 'Welcome back' : 'Create account' }}</h3>
      <p class="text-xs text-gray-500 text-center mb-5">DigiNexa — Digital Marketplace</p>

      <button class="w-full flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-3 font-bold text-gray-700 mb-4 disabled:opacity-60" :disabled="busy" @click="google">
        <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>
        Continue with Google
      </button>
      <div class="text-center text-[11px] text-gray-400 mb-4">or use email</div>

      <input v-if="mode === 'signup'" v-model.trim="name" placeholder="Full name" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-3 outline-none focus:border-indigo-500" />
      <input v-model.trim="email" type="email" placeholder="Email" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-3 outline-none focus:border-indigo-500" />
      <input v-model="password" type="password" placeholder="Password (min 6)" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-2 outline-none focus:border-indigo-500" @keyup.enter="submit" />
      <p v-if="error" class="text-xs text-red-500 font-semibold mb-2">{{ error }}</p>
      <p v-if="info" class="text-xs text-emerald-600 font-semibold mb-2">{{ info }}</p>

      <button class="w-full bg-indigo-600 text-white font-bold py-3.5 rounded-xl mt-1 disabled:opacity-60" :disabled="busy" @click="submit">
        {{ busy ? 'Please wait...' : (mode === 'login' ? 'Login' : 'Sign up') }}
      </button>
      <div class="flex justify-between text-xs mt-4 text-indigo-600 font-semibold">
        <button @click="toggle">{{ mode === 'login' ? 'Create new account' : 'I already have an account' }}</button>
        <button v-if="mode === 'login'" @click="reset">Forgot password?</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '../firebase/index.js'
import { ensureUserDoc } from '../firebase/api.js'

const open = ref(false), mode = ref('login'), busy = ref(false)
const name = ref(''), email = ref(''), password = ref(''), error = ref(''), info = ref('')
const close = () => { open.value = false; error.value = ''; info.value = '' }
const toggle = () => { mode.value = mode.value === 'login' ? 'signup' : 'login'; error.value = ''; info.value = '' }
window.openFirebaseLogin = () => { open.value = true }

const msg = e => ({
  'auth/invalid-credential': 'Wrong email or password', 'auth/email-already-in-use': 'Email already registered',
  'auth/weak-password': 'Password must be at least 6 characters', 'auth/invalid-email': 'Invalid email',
  'auth/popup-closed-by-user': 'Login cancelled', 'auth/unauthorized-domain': 'This domain is not authorized in Firebase Auth settings',
  'auth/operation-not-allowed': 'This login method is not enabled in Firebase Console'
}[e.code] || e.message)

async function done(cred) { await ensureUserDoc(cred.user); location.reload() }
async function run(fn) { busy.value = true; error.value = ''; info.value = ''; try { await done(await fn()) } catch (e) { error.value = msg(e); busy.value = false } }
const google = () => run(() => signInWithPopup(auth, new GoogleAuthProvider()))
const submit = () => {
  if (!email.value || !password.value) { error.value = 'Enter email and password'; return }
  if (mode.value === 'login') return run(() => signInWithEmailAndPassword(auth, email.value, password.value))
  return run(async () => {
    const c = await createUserWithEmailAndPassword(auth, email.value, password.value)
    if (name.value) await updateProfile(c.user, { displayName: name.value })
    return c
  })
}
async function reset() {
  if (!email.value) { error.value = 'Enter your email first'; return }
  try { await sendPasswordResetEmail(auth, email.value); info.value = 'Password reset email sent' } catch (e) { error.value = msg(e) }
}
</script>
