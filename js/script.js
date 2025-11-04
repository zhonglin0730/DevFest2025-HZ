document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.side-nav a');
    const sections = document.querySelectorAll('.page-section');
    const contentSections = document.querySelectorAll('.content-section');

    // 平滑滚动到指定区块
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                // 如果是首页，直接滚动到页面顶部
                if (targetId === '#home') {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                } else {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 根据滚动位置高亮导航链接 - 使用 requestAnimationFrame 优化性能
    let lastScrollTop = 0;
    let ticking = false;

    const navObserver = new IntersectionObserver((entries) => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === ('#' + entry.target.id)) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    }, {
        threshold: 0.3,
        rootMargin: '-50px 0px'
    });

    sections.forEach(section => {
        navObserver.observe(section);
    });

    // 滚动性能优化 - 使用 requestAnimationFrame 节流
    function handleScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                // 导航栏阴影效果（可选）
                const sideNav = document.querySelector('.side-nav');
                if (sideNav) {
                    if (scrollTop > 50) {
                        sideNav.style.boxShadow = '2px 0 20px rgba(0, 0, 0, 0.12)';
                    } else {
                        sideNav.style.boxShadow = '2px 0 15px rgba(0, 0, 0, 0.08)';
                    }
                }
                
                lastScrollTop = scrollTop;
                ticking = false;
            });
            ticking = true;
        }
    }

    // 使用 passive 监听器优化滚动性能
    window.addEventListener('scroll', handleScroll, { passive: true });

    // 内容区块滚动动画 - 使用 IntersectionObserver 和 requestAnimationFrame
    const scrollAnimationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                window.requestAnimationFrame(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.classList.add('fade-in');
                });
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // 为内容区块添加初始状态和滚动动画
    contentSections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        scrollAnimationObserver.observe(section);
    });

    // 页面加载完成后的初始动画 - 使用 requestAnimationFrame
    requestAnimationFrame(() => {
        setTimeout(() => {
            sections.forEach((section, index) => {
                requestAnimationFrame(() => {
                    setTimeout(() => {
                        section.style.opacity = '1';
                        section.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            });
        }, 100);
    });

    // 添加平滑的过渡效果到所有交互元素
    const interactiveElements = document.querySelectorAll('a, button, .content-section, .seal');
    interactiveElements.forEach(element => {
        element.style.willChange = 'transform';
    });
});
