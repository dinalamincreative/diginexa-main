<template>
  <LoginModal />
  <SeoContent />
  <NoNetworkOverlay />
  <SplashScreen />
  <LiveOrderPopup />
  <AppContainer />
  <VpnExpiryModal />
  <GlobalNotificationModal />
  <ReceiptModal />
  <RewardModal />
  <ProxyCheckerModal />
  <ScratchModal />
  <PublicFeedView />
</template>

<script setup>
import LoginModal from './components/LoginModal.vue'
import SeoContent from './components/SeoContent.vue'
import NoNetworkOverlay from './components/NoNetworkOverlay.vue'
import SplashScreen from './components/SplashScreen.vue'
import LiveOrderPopup from './components/LiveOrderPopup.vue'
import AppContainer from './components/AppContainer.vue'
import VpnExpiryModal from './components/VpnExpiryModal.vue'
import GlobalNotificationModal from './components/GlobalNotificationModal.vue'
import ReceiptModal from './components/ReceiptModal.vue'
import RewardModal from './components/RewardModal.vue'
import ProxyCheckerModal from './components/ProxyCheckerModal.vue'
import ScratchModal from './components/ScratchModal.vue'
import PublicFeedView from './components/PublicFeedView.vue'
</script>
