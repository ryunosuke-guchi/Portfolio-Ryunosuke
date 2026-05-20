// ============================================
// Lucide Iconsの初期化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Lucide Iconsを全て描画
  lucide.createIcons();

  // ナビゲーションのアクティブ状態管理を初期化
  initNavigation();

  // スクロールアニメーションを初期化
  initScrollAnimations();
});

// ============================================
// ナビゲーション機能
// ============================================
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  // ナビゲーションリンクのクリックイベント
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        // スムーススクロール
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // スクロール位置に応じてアクティブなナビゲーションリンクを更新
  window.addEventListener('scroll', () => {
    let current = '';
    const headerHeight = document.querySelector('.header').offsetHeight;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight - 100;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  });
}

// ============================================
// スクロールアニメーション（Intersection Observer API使用）
// ============================================
function initScrollAnimations() {
  // アニメーション対象の要素を取得
  const fadeElements = document.querySelectorAll('.fade-in-up');

  // Intersection Observerのオプション
  const observerOptions = {
    root: null, // ビューポートを基準にする
    rootMargin: '-50px', // 要素が50px見えたらトリガー
    threshold: 0 // 要素が少しでも見えたら
  };

  // Observerのコールバック関数
  const observerCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 要素が表示領域に入った時
        entry.target.classList.add('visible');
        // 一度アニメーションしたら監視を解除（再度非表示になっても再アニメーションしない）
        observer.unobserve(entry.target);
      }
    });
  };

  // Observerを作成
  const observer = new IntersectionObserver(observerCallback, observerOptions);

  // 各要素を監視開始
  fadeElements.forEach(element => {
    observer.observe(element);
  });
}

// ============================================
// スムーズなページ内リンク（補助機能）
// ============================================
// すべてのページ内リンクに対してスムーススクロールを適用
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    // "#"のみの場合は処理しない
    if (href === '#') {
      e.preventDefault();
      return;
    }

    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      e.preventDefault();
      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});