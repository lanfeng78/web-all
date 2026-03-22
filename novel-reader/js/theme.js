// 主题切换功能
document.addEventListener('DOMContentLoaded', function() {
    const themeSelect = document.getElementById('theme-select');
    
    // 从本地存储加载主题设置
    const savedTheme = localStorage.getItem('novel-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (themeSelect) {
        themeSelect.value = savedTheme;
    }
    
    // 监听主题切换
    if (themeSelect) {
        themeSelect.addEventListener('change', function() {
            const selectedTheme = this.value;
            document.documentElement.setAttribute('data-theme', selectedTheme);
            localStorage.setItem('novel-theme', selectedTheme);
        });
    }
    
    // 阅读进度条
    updateReadingProgress();
    window.addEventListener('scroll', updateReadingProgress);
    
    // 字体大小控制
    initFontSizeControl();
});

// 更新阅读进度条
function updateReadingProgress() {
    const progressBar = document.querySelector('.reading-progress');
    if (!progressBar) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    
    progressBar.style.width = progress + '%';
}

// 字体大小控制
function initFontSizeControl() {
    const contentText = document.querySelector('.content-text');
    if (!contentText) return;
    
    // 从本地存储加载字体大小
    const savedFontSize = localStorage.getItem('novel-font-size');
    if (savedFontSize) {
        contentText.style.fontSize = savedFontSize + 'px';
    }
    
    // 增大字体
    const increaseBtn = document.getElementById('font-increase');
    if (increaseBtn) {
        increaseBtn.addEventListener('click', function() {
            const currentSize = parseInt(window.getComputedStyle(contentText).fontSize);
            if (currentSize < 24) {
                const newSize = currentSize + 2;
                contentText.style.fontSize = newSize + 'px';
                localStorage.setItem('novel-font-size', newSize);
            }
        });
    }
    
    // 减小字体
    const decreaseBtn = document.getElementById('font-decrease');
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', function() {
            const currentSize = parseInt(window.getComputedStyle(contentText).fontSize);
            if (currentSize > 14) {
                const newSize = currentSize - 2;
                contentText.style.fontSize = newSize + 'px';
                localStorage.setItem('novel-font-size', newSize);
            }
        });
    }
    
    // 重置字体
    const resetBtn = document.getElementById('font-reset');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            contentText.style.fontSize = '18px';
            localStorage.removeItem('novel-font-size');
        });
    }
}
