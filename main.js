/**
 * Spun Store - Main bootstrap with integrated user profile login codes
 */

import { $, t } from './ui/dom.js';
import { init, getState, setState, subscribe } from './state.js';
import { renderNav } from './ui/nav-view.js';
import { renderHome } from './ui/home-view.js';
import { renderQueens } from './ui/queens-view.js';
import { renderChat } from './ui/chat-view.js';
import { renderPrivateChat } from './ui/private-chat-view.js';
import { renderWellness } from './ui/wellness-view.js';
import { renderShop } from './ui/shop-view.js';
import { renderLogin } from './ui/login-view.js';

document.addEventListener('DOMContentLoaded', async () => {
  await init();

  const viewContainer = $('#view-container');
  const navContainer = $('#nav-container');

  function renderView(tab) {
    const state = getState();

    // Check if user is logged in via code validation gate (186, 011, 908)
    if (!state.userProfile) {
      navContainer.style.display = 'none';
      viewContainer.dataset.view = 'login';
      updateHeader('login');
      renderLogin(viewContainer, () => {
        navContainer.style.display = 'block';
        setState({ currentTab: 'home' });
        renderView('home');
      });
      return;
    }

    navContainer.style.display = 'block';
    viewContainer.innerHTML = '';
    viewContainer.dataset.view = tab;

    switch (tab) {
      case 'home':
        renderHome(viewContainer);
        break;
      case 'queens':
        renderQueens(viewContainer);
        break;
      case 'chat':
        renderChat(viewContainer);
        break;
      case 'private':
        renderPrivateChat(viewContainer);
        break;
      case 'boutique':
        renderShop(viewContainer);
        break;
      case 'wellness':
        renderWellness(viewContainer);
        break;
    }

    updateHeader(tab);
    renderNav(navContainer, tab, navigateTo);
  }

  function navigateTo(tab) {
    setState({ currentTab: tab });
    renderView(tab);
  }

  function updateHeader(tab) {
    const titles = {
      login: { title: 'BAMBI QUEENS', subtitle: 'Enter Secure Code' },
      home: { title: 'header.home', subtitle: 'header.homeSub' },
      queens: { title: 'header.queens', subtitle: 'header.queensSub' },
      chat: { title: 'header.chat', subtitle: 'header.chatSub' },
      private: { title: 'header.private', subtitle: 'header.privateSub' },
      boutique: { title: 'header.boutique', subtitle: 'header.boutiqueSub' },
      wellness: { title: 'header.wellness', subtitle: 'header.wellnessSub' },
    };

    const info = titles[tab] || titles.home;
    const header = $('#app-header');
    
    // Resolve localized titles safely
    const mainTitle = info.title.startsWith('header.') ? t(info.title) : info.title;
    const subTitle = info.subtitle.startsWith('header.') ? t(info.subtitle) : info.subtitle;

    header.innerHTML = `
      <div class="app-logo">
        <span class="app-logo__icon">👑</span>
        <span class="app-logo__text">Bambi Queens</span>
      </div>
      <div class="header-info">
        <h1 class="header-title">${mainTitle}</h1>
        <p class="header-subtitle">${subTitle}</p>
      </div>
    `;
  }

  window.addEventListener('navigate', (e) => {
    navigateTo(e.detail);
  });

  subscribe((state) => {
    if (state.currentTab !== viewContainer.dataset?.view && state.userProfile) {
      renderView(state.currentTab);
    }
  });

  renderView(getState().currentTab);
});
