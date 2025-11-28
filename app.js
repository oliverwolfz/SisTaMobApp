// Aplicativo SisTa - Versão Mobile
class SisTaApp {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.currentEditId = null;
        this.nextId = 1;
        
        this.initializeElements();
        this.bindEvents();
        this.loadTasks();
        this.updateUI();
        
        // Registrar Service Worker para PWA
        this.registerServiceWorker();
    }
    
    initializeElements() {
        // Elementos principais
        this.taskInput = document.getElementById('taskInput');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        
        // Filtros
        this.filterButtons = document.querySelectorAll('.filter-btn');
        
        // Estatísticas
        this.totalTasksEl = document.getElementById('totalTasks');
        this.pendingTasksEl = document.getElementById('pendingTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        
        // Modal
        this.editModal = document.getElementById('editModal');
        this.editTaskInput = document.getElementById('editTaskInput');
        this.editPrioritySelect = document.getElementById('editPrioritySelect');
        this.closeModalBtn = document.getElementById('closeModalBtn');
        this.cancelEditBtn = document.getElementById('cancelEditBtn');
        this.saveEditBtn = document.getElementById('saveEditBtn');
        
        // FAB e Toast
        this.fab = document.getElementById('fabAddTask');
        this.toast = document.getElementById('toast');
    }
    
    bindEvents() {
        // Adicionar tarefa
        this.addTaskBtn.addEventListener('click', () => this.addTask());
        this.fab.addEventListener('click', () => this.focusTaskInput());
        
        // Enter no input
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        
        // Filtros
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
        });
        
        // Modal
        this.closeModalBtn.addEventListener('click', () => this.closeEditModal());
        this.cancelEditBtn.addEventListener('click', () => this.closeEditModal());
        this.saveEditBtn.addEventListener('click', () => this.saveEditedTask());
        
        // Fechar modal clicando no backdrop
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) this.closeEditModal();
        });
        
        // Enter no modal
        this.editTaskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.saveEditedTask();
        });
        
        // Scroll para mostrar/esconder FAB
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            this.fab.style.display = 'flex';
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                if (window.scrollY > 200) {
                    this.fab.style.display = 'flex';
                } else {
                    this.fab.style.display = 'none';
                }
            }, 150);
        });
        
        // Suporte a gestos touch
        this.addTouchSupport();
    }
    
    addTouchSupport() {
        let startX, startY, currentX, currentY;
        let isSwipe = false;
        
        this.taskList.addEventListener('touchstart', (e) => {
            const touch = e.touches[0];
            startX = touch.clientX;
            startY = touch.clientY;
            isSwipe = false;
        });
        
        this.taskList.addEventListener('touchmove', (e) => {
            if (!startX || !startY) return;
            
            const touch = e.touches[0];
            currentX = touch.clientX;
            currentY = touch.clientY;
            
            const diffX = Math.abs(currentX - startX);
            const diffY = Math.abs(currentY - startY);
            
            if (diffX > diffY && diffX > 50) {
                isSwipe = true;
                e.preventDefault();
            }
        });
        
        this.taskList.addEventListener('touchend', (e) => {
            if (isSwipe && startX && currentX) {
                const taskItem = e.target.closest('.task-item');
                if (taskItem) {
                    const swipeDistance = currentX - startX;
                    if (swipeDistance > 100) {
                        // Swipe right - marcar como concluída
                        const taskId = parseInt(taskItem.dataset.id);
                        this.toggleTaskStatus(taskId);
                    } else if (swipeDistance < -100) {
                        // Swipe left - deletar
                        const taskId = parseInt(taskItem.dataset.id);
                        this.deleteTask(taskId);
                    }
                }
            }
            
            startX = startY = currentX = currentY = null;
            isSwipe = false;
        });
    }
    
    loadTasks() {
        try {
            const savedTasks = localStorage.getItem('sista-tasks');
            const savedNextId = localStorage.getItem('sista-next-id');
            
            if (savedTasks) {
                this.tasks = JSON.parse(savedTasks);
            }
            
            if (savedNextId) {
                this.nextId = parseInt(savedNextId);
            } else if (this.tasks.length > 0) {
                this.nextId = Math.max(...this.tasks.map(t => t.id)) + 1;
            }
        } catch (error) {
            console.error('Erro ao carregar tarefas:', error);
            this.showToast('Erro ao carregar tarefas', 'error');
        }
    }
    
    saveTasks() {
        try {
            localStorage.setItem('sista-tasks', JSON.stringify(this.tasks));
            localStorage.setItem('sista-next-id', this.nextId.toString());
        } catch (error) {
            console.error('Erro ao salvar tarefas:', error);
            this.showToast('Erro ao salvar tarefas', 'error');
        }
    }
    
    addTask() {
        const text = this.taskInput.value.trim();
        const priority = this.prioritySelect.value;
        
        if (!text) {
            this.showToast('Digite uma descrição para a tarefa', 'warning');
            return;
        }
        
        const newTask = {
            id: this.nextId++,
            text: text,
            priority: priority,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };
        
        this.tasks.push(newTask);
        this.taskInput.value = '';
        this.prioritySelect.value = 'medium';
        
        this.saveTasks();
        this.updateUI();
        this.showToast('Tarefa adicionada com sucesso!', 'success');
        
        // Scroll para a nova tarefa
        setTimeout(() => {
            const newTaskElement = document.querySelector(`[data-id="${newTask.id}"]`);
            if (newTaskElement) {
                newTaskElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 100);
    }
    
    toggleTaskStatus(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        task.completed = !task.completed;
        task.completedAt = task.completed ? new Date().toISOString() : null;
        
        this.saveTasks();
        this.updateUI();
        
        const message = task.completed ? 'Tarefa concluída!' : 'Tarefa reaberta!';
        this.showToast(message, 'success');
    }
    
    deleteTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        if (confirm(`Tem certeza que deseja excluir a tarefa "${task.text}"?`)) {
            this.tasks = this.tasks.filter(t => t.id !== taskId);
            this.saveTasks();
            this.updateUI();
            this.showToast('Tarefa excluída!', 'success');
        }
    }
    
    editTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        this.currentEditId = taskId;
        this.editTaskInput.value = task.text;
        this.editPrioritySelect.value = task.priority;
        this.editModal.style.display = 'flex';
        
        // Focar no input após a animação
        setTimeout(() => {
            this.editTaskInput.focus();
            this.editTaskInput.select();
        }, 300);
    }
    
    saveEditedTask() {
        const text = this.editTaskInput.value.trim();
        const priority = this.editPrioritySelect.value;
        
        if (!text) {
            this.showToast('Digite uma descrição para a tarefa', 'warning');
            return;
        }
        
        const task = this.tasks.find(t => t.id === this.currentEditId);
        if (task) {
            task.text = text;
            task.priority = priority;
            task.updatedAt = new Date().toISOString();
            
            this.saveTasks();
            this.updateUI();
            this.closeEditModal();
            this.showToast('Tarefa atualizada!', 'success');
        }
    }
    
    closeEditModal() {
        this.editModal.style.display = 'none';
        this.currentEditId = null;
    }
    
    setFilter(filter) {
        this.currentFilter = filter;
        
        // Atualizar botões
        this.filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.updateTaskList();
    }
    
    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'pending':
                return this.tasks.filter(t => !t.completed);
            case 'completed':
                return this.tasks.filter(t => t.completed);
            default:
                return this.tasks;
        }
    }
    
    updateUI() {
        this.updateTaskList();
        this.updateStats();
    }
    
    updateTaskList() {
        const filteredTasks = this.getFilteredTasks();
        
        // Ordenar tarefas: não concluídas primeiro, depois por prioridade
        filteredTasks.sort((a, b) => {
            if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
            }
            
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
        
        this.taskList.innerHTML = '';
        
        if (filteredTasks.length === 0) {
            this.emptyState.style.display = 'block';
            return;
        }
        
        this.emptyState.style.display = 'none';
        
        filteredTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            this.taskList.appendChild(taskElement);
        });
    }
    
    createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.priority}-priority ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;
        
        const priorityEmoji = {
            high: '🔴',
            medium: '🟡',
            low: '🟢'
        };
        
        const priorityText = {
            high: 'Alta',
            medium: 'Média',
            low: 'Baixa'
        };
        
        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <span class="task-text">${this.escapeHtml(task.text)}</span>
            <span class="priority-tag ${task.priority}-priority-tag">
                ${priorityEmoji[task.priority]} ${priorityText[task.priority]}
            </span>
            <div class="task-actions">
                <button class="task-btn edit-btn" title="Editar tarefa">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="task-btn delete-btn" title="Excluir tarefa">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        // Event listeners
        const checkbox = li.querySelector('.task-checkbox');
        const editBtn = li.querySelector('.edit-btn');
        const deleteBtn = li.querySelector('.delete-btn');
        
        checkbox.addEventListener('change', () => this.toggleTaskStatus(task.id));
        editBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.editTask(task.id);
        });
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.deleteTask(task.id);
        });
        
        return li;
    }
    
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;
        
        this.totalTasksEl.textContent = total;
        this.pendingTasksEl.textContent = pending;
        this.completedTasksEl.textContent = completed;
    }
    
    focusTaskInput() {
        this.taskInput.focus();
        this.taskInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    showToast(message, type = 'info') {
        const toast = this.toast;
        const icon = toast.querySelector('.toast-icon');
        const messageEl = toast.querySelector('.toast-message');
        
        // Definir ícone baseado no tipo
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        icon.className = `toast-icon ${icons[type] || icons.info}`;
        messageEl.textContent = message;
        
        // Mostrar toast
        toast.classList.add('show');
        
        // Esconder após 3 segundos
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    async registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('sw.js');
                console.log('Service Worker registrado:', registration);
            } catch (error) {
                console.log('Erro ao registrar Service Worker:', error);
            }
        }
    }
    
    // Métodos para exportar/importar dados
    exportData() {
        const data = {
            tasks: this.tasks,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `sista-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        URL.revokeObjectURL(url);
        this.showToast('Backup exportado com sucesso!', 'success');
    }
    
    importData(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.tasks && Array.isArray(data.tasks)) {
                    if (confirm('Isso substituirá todas as tarefas atuais. Continuar?')) {
                        this.tasks = data.tasks;
                        this.nextId = Math.max(...this.tasks.map(t => t.id), 0) + 1;
                        this.saveTasks();
                        this.updateUI();
                        this.showToast('Dados importados com sucesso!', 'success');
                    }
                } else {
                    this.showToast('Arquivo de backup inválido', 'error');
                }
            } catch (error) {
                this.showToast('Erro ao importar dados', 'error');
            }
        };
        reader.readAsText(file);
    }
}

// Inicializar aplicativo quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    window.sistaApp = new SisTaApp();
});

// Adicionar suporte para instalação PWA
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Mostrar botão de instalação personalizado se necessário
    console.log('PWA pode ser instalado');
});

window.addEventListener('appinstalled', () => {
    console.log('PWA foi instalado');
    if (window.sistaApp) {
        window.sistaApp.showToast('App instalado com sucesso!', 'success');
    }
});

// Função global para instalar PWA
window.installPWA = async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        
        if (outcome === 'accepted') {
            console.log('Usuário aceitou instalar o PWA');
        }
        
        deferredPrompt = null;
    }
};

