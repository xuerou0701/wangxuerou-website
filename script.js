// DOM元素选择
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const menu = document.querySelector('.menu');
const navLinks = document.querySelectorAll('nav a');
const backToTopBtn = document.getElementById('back-to-top');
const imageViewer = document.getElementById('image-viewer');
const imageViewerImg = document.querySelector('.image-viewer-img');
const imageViewerClose = document.querySelector('.image-viewer-close');
const galleryImages = document.querySelectorAll('.gallery-item img');
const contactForm = document.getElementById('contact-form');
const skillBars = document.querySelectorAll('.skill-progress-bar');

// 导航栏滚动效果
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // 返回顶部按钮显示/隐藏
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
    
    // 监听滚动位置，更新导航高亮
    const sections = document.querySelectorAll('section');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
    
    // 技能进度条动画
    if (window.scrollY >= document.getElementById('skills').offsetTop - 500) {
        skillBars.forEach(bar => {
            const percentage = bar.style.width;
            bar.style.width = 0;
            setTimeout(() => {
                bar.style.width = percentage;
            }, 300);
        });
    }
});

// 移动端菜单切换
mobileMenuBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// 导航链接点击事件 - 平滑滚动
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // 关闭移动端菜单
        menu.classList.remove('active');
        
        // 平滑滚动到对应区块
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 返回顶部按钮点击事件
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 图片查看器功能
galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        imageViewerImg.src = img.src;
        imageViewer.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

// 关闭图片查看器
imageViewerClose.addEventListener('click', () => {
    imageViewer.classList.remove('show');
    document.body.style.overflow = 'auto';
});

// 点击图片查看器外部关闭
imageViewer.addEventListener('click', (e) => {
    if (e.target === imageViewer) {
        imageViewer.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// 表单提交处理
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 模拟表单提交
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.disabled = true;
        submitBtn.textContent = '发送中...';
        
        // 模拟网络请求延迟
        setTimeout(() => {
            // 重置表单
            contactForm.reset();
            
            // 显示提交成功提示
            submitBtn.textContent = '发送成功！';
            submitBtn.style.backgroundColor = '#2ecc71';
            
            // 恢复按钮状态
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                submitBtn.style.backgroundColor = '';
            }, 2000);
        }, 1500);
    });
}

// 页面加载完成后的动画效果
window.addEventListener('load', () => {
    // 添加页面加载动画
    document.body.classList.add('loaded');
    
    // 初始化技能进度条
    skillBars.forEach(bar => {
        bar.style.width = 0;
    });
});

// 平滑滚动
// 为所有带有锚点的链接添加平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 为照片区块添加更多交互效果
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach((item, index) => {
    // 添加延迟加载动画
    item.style.opacity = 0;
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    setTimeout(() => {
        item.style.opacity = 1;
        item.style.transform = 'translateY(0)';
    }, 300 + index * 100);
});

// 响应式调整
function handleResize() {
    // 在小屏幕上关闭菜单
    if (window.innerWidth > 768) {
        menu.classList.remove('active');
    }
}

// 监听窗口大小变化
window.addEventListener('resize', handleResize);

// 初始化调用一次
handleResize();