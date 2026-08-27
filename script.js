// Menu Data
const menuData = [
    {
        id: 1,
        name: "Rihana's Way",
        category: "pizzas",
        price: "$14.99",
        description: "Garlic cream, cheese, toppings, and red sauce",
        emoji: "🍕"
    },
    {
        id: 2,
        name: "Margherita",
        category: "pizzas",
        price: "$12.99",
        description: "Fresh tomato, mozzarella, and basil",
        emoji: "🍕"
    },
    {
        id: 3,
        name: "Spicy Chicken",
        category: "pizzas",
        price: "$13.99",
        description: "Grilled chicken, jalapeños, and hot sauce",
        emoji: "🌶️"
    },
    {
        id: 4,
        name: "Buffalo Wings",
        category: "wings",
        price: "$11.99",
        description: "Crispy wings with buffalo sauce",
        emoji: "🍗"
    },
    {
        id: 5,
        name: "Lemon Pepper Wings",
        category: "wings",
        price: "$11.99",
        description: "Tangy lemon and cracked pepper",
        emoji: "🍗"
    },
    {
        id: 6,
        name: "Garlic Parmesan Wings",
        category: "wings",
        price: "$12.99",
        description: "Roasted garlic and parmesan cheese",
        emoji: "🍗"
    },
    {
        id: 7,
        name: "Family Pizza Bundle",
        category: "specials",
        price: "$34.99",
        description: "2 Large pizzas + 1 wing combo + soda",
        emoji: "📦"
    },
    {
        id: 8,
        name: "Halal Feast",
        category: "specials",
        price: "$24.99",
        description: "Certified halal pizza with premium halal chicken",
        emoji: "✨"
    }
];

let currentFilter = 'all';
let cartItems = [];

// Initialize menu on page load
document.addEventListener('DOMContentLoaded', function() {
    renderMenu('all');
    initializeChatbot();
});

// Render Menu Items
function renderMenu(filter = 'all') {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';

    const filteredMenu = filter === 'all' 
        ? menuData 
        : menuData.filter(item => item.category === filter);

    filteredMenu.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <div class="menu-item-image">${item.emoji}</div>
            <div class="menu-item-content">
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-desc">${item.description}</div>
                <div class="menu-item-price">${item.price}</div>
                <button class="menu-item-btn" onclick="addToCart('${item.name}', '${item.price}')">Add to Cart</button>
            </div>
        `;
        menuGrid.appendChild(menuItem);
    });
}

// Filter menu by category
function filterMenu(category) {
    currentFilter = category;
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderMenu(category);
}

// AI Recommendations
function getAIRecommendation() {
    const spiceLevel = document.getElementById('spiceLevel').value;
    const protein = document.getElementById('protein').value;
    const dietary = document.getElementById('dietary').value;

    const recommendations = {
        'Mild_Vegetarian': "🌿 Try our fresh Margherita Pizza - perfect for vegetarians who prefer milder flavors!",
        'Mild_Chicken': "🍗 Enjoy our Garlic Parmesan Wings with a mild Chicken Pizza - delicious and not too spicy!",
        'Mild_Beef': "🍕 Try Rihana's Way Pizza with our tender beef toppings - a house favorite!",
        'Medium_Mixed': "🔥 Our Spicy Chicken Pizza is perfect for medium heat lovers - great mix of flavors!",
        'Hot_Chicken': "🌶️ Go for our Buffalo Wings + Spicy Chicken Pizza combo - perfect heat level!",
        'Hot_Beef': "🚀 Try the hottest: Buffalo Wings + our homemade hot sauce special!",
        'ExtraHot_Mixed': "🔥🔥 Ultimate heat: Spicy Chicken Pizza + our extra hot Buffalo Wings!",
        'Halal': "✨ Our Certified Halal Feast is perfect - premium halal chicken with all dietary requirements!",
        'Vegan': "🌱 Try our Vegan Margherita with dairy-free cheese option!",
        'GlutenFree': "🌾 Ask for our gluten-free crust options - available on all pizzas!"
    };

    let recommendationKey = `${spiceLevel}_${protein}`;
    
    // Check dietary first
    if (dietary !== 'No Preference') {
        recommendationKey = dietary;
    }

    const recommendation = recommendations[recommendationKey] || 
        `✨ Based on your preferences, we recommend trying our ${protein.toLowerCase()} options with ${spiceLevel.toLowerCase()} spice level!`;

    // Show recommendation
    const recommendationBox = document.getElementById('recommendation');
    const recommendationText = document.getElementById('recommendationText');
    
    recommendationText.textContent = recommendation;
    recommendationBox.style.display = 'block';
    
    // Scroll to recommendation
    recommendationBox.scrollIntoView({ behavior: 'smooth' });
}

// Add to Cart
function addToCart(itemName, price) {
    cartItems.push({ name: itemName, price: price });
    showNotification(`✅ ${itemName} added to cart!`);
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Chatbot
let chatMessages = [];
const chatResponses = {
    'menu': "Our menu includes delicious pizzas, wings, and specials. Check out Rihana's Way pizza - it's our signature dish!",
    'order': "You can order directly through our website or by calling us at (602) 555-5555. We offer delivery and takeout!",
    'allergy': "Please let us know about your allergies! We have halal, vegan, and gluten-free options. Call us to discuss your needs.",
    'halal': "Yes! We offer certified halal options including our Halal Feast combo. All halal items are clearly marked on our menu.",
    'hours': "We're open Mon-Sun: 11:00 AM - 10:00 PM. You can visit us or order online anytime!",
    'location': "📍 We're located at 3143 E Greenway Rd #903, Phoenix, AZ 85032",
    'delivery': "We offer fast delivery! Enter your address at checkout to see delivery availability.",
    'default': "Great question! I can help you with menu info, orders, allergies, hours, delivery, or our location. What would you like to know?"
};

function initializeChatbot() {
    const chatMessages = document.getElementById('chatMessages');
    const welcomeMessage = document.createElement('div');
    welcomeMessage.className = 'chat-message bot';
    welcomeMessage.innerHTML = `<div class="chat-message-text">👋 Hi! I'm Rihana's AI Assistant. How can I help you today?</div>`;
    chatMessages.appendChild(welcomeMessage);
}

function toggleChat() {
    const chatbot = document.querySelector('.chatbot-container');
    chatbot.classList.toggle('active');
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const userMessage = chatInput.value.trim();
    
    if (!userMessage) return;
    
    const chatMessages = document.getElementById('chatMessages');
    
    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user';
    userMsg.innerHTML = `<div class="chat-message-text">${userMessage}</div>`;
    chatMessages.appendChild(userMsg);
    
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Get AI response
    setTimeout(() => {
        const response = getAIResponse(userMessage.toLowerCase());
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-message bot';
        botMsg.innerHTML = `<div class="chat-message-text">${response}</div>`;
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

function getAIResponse(message) {
    // Check for keywords
    for (const [key, response] of Object.entries(chatResponses)) {
        if (message.includes(key)) {
            return response;
        }
    }
    return chatResponses.default;
}

// SEO: Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Performance: Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
}