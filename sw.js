// Service Worker para SisTa PWA
const CACHE_NAME = 'sista-v1.0.0';
const urlsToCache = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './manifest.json',
    './iconsista.svg',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// Instalação do Service Worker
self.addEventListener('install', (event) => {
    console.log('Service Worker: Instalando...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Service Worker: Cache aberto');
                return cache.addAll(urlsToCache);
            })
            .then(() => {
                console.log('Service Worker: Todos os arquivos foram cacheados');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('Service Worker: Erro ao cachear arquivos:', error);
            })
    );
});

// Ativação do Service Worker
self.addEventListener('activate', (event) => {
    console.log('Service Worker: Ativando...');
    
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Service Worker: Removendo cache antigo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('Service Worker: Ativado e assumindo controle');
            return self.clients.claim();
        })
    );
});

// Interceptação de requisições
self.addEventListener('fetch', (event) => {
    // Estratégia: Cache First para recursos estáticos
    if (event.request.destination === 'style' || 
        event.request.destination === 'script' || 
        event.request.destination === 'image' ||
        event.request.url.includes('font-awesome')) {
        
        event.respondWith(
            caches.match(event.request)
                .then((response) => {
                    if (response) {
                        return response;
                    }
                    return fetch(event.request).then((response) => {
                        // Verificar se a resposta é válida
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        // Clonar a resposta
                        const responseToCache = response.clone();
                        
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    });
                })
                .catch(() => {
                    // Fallback para recursos críticos
                    if (event.request.destination === 'document') {
                        return caches.match('./index.html');
                    }
                })
        );
    }
    // Estratégia: Network First para o HTML principal
    else if (event.request.destination === 'document') {
        event.respondWith(
            fetch(event.request)
                .then((response) => {
                    // Cachear a nova versão
                    const responseToCache = response.clone();
                    caches.open(CACHE_NAME)
                        .then((cache) => {
                            cache.put(event.request, responseToCache);
                        });
                    return response;
                })
                .catch(() => {
                    // Fallback para cache se offline
                    return caches.match(event.request)
                        .then((response) => {
                            return response || caches.match('./index.html');
                        });
                })
        );
    }
    // Para outras requisições, usar estratégia padrão
    else {
        event.respondWith(
            fetch(event.request)
                .catch(() => {
                    return caches.match(event.request);
                })
        );
    }
});

// Sincronização em background
self.addEventListener('sync', (event) => {
    console.log('Service Worker: Sincronização em background:', event.tag);
    
    if (event.tag === 'background-sync') {
        event.waitUntil(
            // Aqui você pode implementar sincronização de dados
            // Por exemplo, enviar tarefas pendentes para um servidor
            console.log('Executando sincronização em background')
        );
    }
});

// Notificações push (para futuras implementações)
self.addEventListener('push', (event) => {
    console.log('Service Worker: Notificação push recebida');
    
    const options = {
        body: event.data ? event.data.text() : 'Nova notificação do SisTa',
        icon: './icon-192x192.png',
        badge: './icon-72x72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Abrir App',
                icon: './icon-96x96.png'
            },
            {
                action: 'close',
                title: 'Fechar',
                icon: './icon-96x96.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('SisTa', options)
    );
});

// Clique em notificações
self.addEventListener('notificationclick', (event) => {
    console.log('Service Worker: Clique na notificação:', event.notification.tag);
    
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('./')
        );
    }
});

// Mensagens do cliente
self.addEventListener('message', (event) => {
    console.log('Service Worker: Mensagem recebida:', event.data);
    
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_NAME });
    }
});

// Tratamento de erros
self.addEventListener('error', (event) => {
    console.error('Service Worker: Erro:', event.error);
});

self.addEventListener('unhandledrejection', (event) => {
    console.error('Service Worker: Promise rejeitada:', event.reason);
    event.preventDefault();
});

