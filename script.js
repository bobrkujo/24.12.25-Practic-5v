// Sample data
const salesData = {
    labels: ['1', '3', '5', '7', '9', '11', '13', '15', '17', '19', '21', '23', '25', '27', '29'],
    datasets: [{
        label: 'Продажи',
        data: [1200, 1900, 1500, 2100, 2400, 2200, 2800, 2600, 3100, 2900, 3300, 3500, 3200, 3800, 4000],
        borderColor: '#0071e3',
        backgroundColor: 'rgba(0, 113, 227, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#0071e3'
    }]
};

const topProductsData = {
    labels: ['iPhone 15', 'MacBook Pro', 'AirPods Pro', 'iPad Air', 'Apple Watch'],
    datasets: [{
        label: 'Продажи',
        data: [4500, 3800, 3200, 2900, 2400],
        backgroundColor: [
            '#0071e3',
            '#34c759',
            '#ff9500',
            '#af52de',
            '#ff375f'
        ]
    }]
};

const categoryData = {
    labels: ['Электроника', 'Одежда', 'Дом и сад', 'Спорт', 'Книги'],
    datasets: [{
        data: [35, 25, 20, 12, 8],
        backgroundColor: [
            '#0071e3',
            '#34c759',
            '#ff9500',
            '#af52de',
            '#ff375f'
        ]
    }]
};

const ordersData = [
    { id: '#12345', customer: 'Иван Петров', product: 'iPhone 15 Pro', amount: 999, status: 'completed' },
    { id: '#12344', customer: 'Мария Сидорова', product: 'MacBook Pro', amount: 1999, status: 'processing' },
    { id: '#12343', customer: 'Алексей Иванов', product: 'AirPods Pro', amount: 249, status: 'completed' },
    { id: '#12342', customer: 'Ольга Смирнова', product: 'iPad Air', amount: 599, status: 'pending' },
    { id: '#12341', customer: 'Дмитрий Козлов', product: 'Apple Watch', amount: 399, status: 'completed' },
    { id: '#12340', customer: 'Елена Волкова', product: 'iPhone 15', amount: 799, status: 'processing' },
    { id: '#12339', customer: 'Сергей Морозов', product: 'iPad Pro', amount: 1099, status: 'completed' },
];

// Initialize charts
let salesChart, productsChart, categoryChart;

function initCharts() {
    // Sales Trend Chart
    const salesCtx = document.getElementById('salesTrendChart').getContext('2d');
    salesChart = new Chart(salesCtx, {
        type: 'line',
        data: salesData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 13 },
                    bodyFont: { size: 14, weight: 'bold' },
                    callbacks: {
                        label: function(context) {
                            return '$' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    },
                    grid: {
                        color: '#f0f0f0'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Top Products Chart
    const productsCtx = document.getElementById('topProductsChart').getContext('2d');
    productsChart = new Chart(productsCtx, {
        type: 'bar',
        data: topProductsData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f0f0'
                    }
                },
                y: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Category Chart
    const categoryCtx = document.getElementById('categoryChart').getContext('2d');
    categoryChart = new Chart(categoryCtx, {
        type: 'doughnut',
        data: categoryData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });

    // Create custom legend
    createCategoryLegend();
}

function createCategoryLegend() {
    const legendContainer = document.getElementById('categoryLegend');
    legendContainer.innerHTML = '';
    
    categoryData.labels.forEach((label, index) => {
        const legendItem = document.createElement('div');
        legendItem.className = 'legend-item';
        
        const color = document.createElement('div');
        color.className = 'legend-color';
        color.style.backgroundColor = categoryData.datasets[0].backgroundColor[index];
        
        const labelSpan = document.createElement('span');
        labelSpan.className = 'legend-label';
        labelSpan.textContent = label;
        
        const valueSpan = document.createElement('span');
        valueSpan.className = 'legend-value';
        valueSpan.textContent = categoryData.datasets[0].data[index] + '%';
        
        legendItem.appendChild(color);
        legendItem.appendChild(labelSpan);
        legendItem.appendChild(valueSpan);
        legendContainer.appendChild(legendItem);
    });
}

// Populate orders table
function populateOrdersTable() {
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = '';
    
    ordersData.forEach(order => {
        const row = tbody.insertRow();
        
        row.insertCell(0).textContent = order.id;
        row.insertCell(1).textContent = order.customer;
        row.insertCell(2).textContent = order.product;
        row.insertCell(3).textContent = '$' + order.amount;
        
        const statusCell = row.insertCell(4);
        const statusSpan = document.createElement('span');
        statusSpan.className = `status ${order.status}`;
        
        const statusText = {
            'completed': 'Выполнен',
            'processing': 'В обработке',
            'pending': 'Ожидание'
        };
        
        statusSpan.textContent = statusText[order.status];
        statusCell.appendChild(statusSpan);
    });
}

// Sort table
let sortDirection = {};
function sortTable(columnIndex) {
    const table = document.getElementById('ordersTable');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.rows);
    
    // Toggle sort direction
    sortDirection[columnIndex] = !sortDirection[columnIndex];
    const ascending = sortDirection[columnIndex];
    
    rows.sort((a, b) => {
        let aValue = a.cells[columnIndex].textContent;
        let bValue = b.cells[columnIndex].textContent;
        
        // Handle numeric values
        if (columnIndex === 3) {
            aValue = parseFloat(aValue.replace('$', ''));
            bValue = parseFloat(bValue.replace('$', ''));
        }
        
        if (aValue < bValue) return ascending ? -1 : 1;
        if (aValue > bValue) return ascending ? 1 : -1;
        return 0;
    });
    
    // Re-append sorted rows
    rows.forEach(row => tbody.appendChild(row));
    
    // Update sort icons
    document.querySelectorAll('.sort-icon').forEach(icon => {
        icon.textContent = '↕';
    });
    table.querySelectorAll('th')[columnIndex].querySelector('.sort-icon').textContent = ascending ? '↑' : '↓';
}

// Time range selector
document.getElementById('timeRange').addEventListener('change', function(e) {
    console.log('Выбран период:', e.target.value, 'дней');
    // Here you would normally fetch new data based on the selected time range
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    populateOrdersTable();
});
