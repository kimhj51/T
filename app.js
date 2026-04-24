document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memoInput');
    const addMemoBtn = document.getElementById('addMemoBtn');
    const memoList = document.getElementById('memoList');

    // Load memos from local storage
    let memos = JSON.parse(localStorage.getItem('memos')) || [];

    // Render initial memos
    renderMemos();

    // Add memo event listener
    addMemoBtn.addEventListener('click', addMemo);

    // Ctrl+Enter / Cmd+Enter to add memo
    memoInput.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            addMemo();
        }
    });

    function addMemo() {
        const text = memoInput.value.trim();
        if (text === '') {
            memoInput.focus();
            return;
        }

        const newMemo = {
            id: Date.now().toString(),
            text: text,
            date: new Date().toISOString()
        };

        memos.unshift(newMemo); // Add to beginning
        saveMemos();
        
        // Add to DOM
        const memoElement = createMemoElement(newMemo);
        memoList.insertBefore(memoElement, memoList.firstChild);

        // Clear input
        memoInput.value = '';
        memoInput.focus();
    }

    function deleteMemo(id, element) {
        // Samurai Slash Animation
        element.style.animation = 'slashOut 0.4s cubic-bezier(0.1, 0.9, 0.2, 1) forwards';
        
        setTimeout(() => {
            memos = memos.filter(memo => memo.id !== id);
            saveMemos();
            element.remove();
        }, 400);
    }

    function saveMemos() {
        localStorage.setItem('memos', JSON.stringify(memos));
    }

    function createMemoElement(memo) {
        const div = document.createElement('div');
        div.className = 'memo-card';
        div.id = `memo-${memo.id}`;

        const content = document.createElement('div');
        content.className = 'memo-content';
        content.textContent = memo.text;

        const footer = document.createElement('div');
        footer.className = 'memo-footer';

        const date = document.createElement('div');
        date.className = 'memo-date';
        date.textContent = formatDate(memo.date);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '베기(삭제)';
        deleteBtn.onclick = () => deleteMemo(memo.id, div);

        footer.appendChild(date);
        footer.appendChild(deleteBtn);

        div.appendChild(content);
        div.appendChild(footer);

        return div;
    }

    function renderMemos() {
        memoList.innerHTML = '';
        memos.forEach(memo => {
            const memoElement = createMemoElement(memo);
            memoList.appendChild(memoElement);
        });
    }

    function formatDate(isoString) {
        const date = new Date(isoString);
        return new Intl.DateTimeFormat('ko-KR', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    }
});
