const AuthService = {
    login: (email, password) => $.ajax({ url: API_URL + 'auth/login', method: 'POST', contentType: 'application/json', data: JSON.stringify({email, password}) }),
    register: (data) => $.ajax({ url: API_URL + 'auth/register', method: 'POST', contentType: 'application/json', data: JSON.stringify(data) }),
    getProfile: () => $.get(API_URL + 'auth/me'),
    logout: () => {
        $.ajax({ url: API_URL + 'auth/logout', method: 'POST' }).always(() => {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('userRole');
            window.location.href = 'login.html';
        });
    }
};

const BookService = {
    getBooks: () => $.get(API_URL + 'books?limit=1000'),
    getBookById: (id) => $.get(API_URL + 'books/' + id),

    createBook: (data) => $.ajax({ 
        url: API_URL + 'books', 
        method: 'POST', 
        contentType: 'application/json', 
        data: JSON.stringify(data) 
    }),
    
    updateBook: (id, data) => $.ajax({ 
        url: API_URL + 'books/' + id, 
        method: 'PUT', 
        contentType: 'application/json', 
        data: JSON.stringify(data) 
    }),

    deleteBook: (id) => $.ajax({ url: API_URL + 'books/' + id, method: 'DELETE' })
};

const LoanService = {
    getLoans: () => $.get(API_URL + 'loans'), 
    
    borrowBook: (bookId, memberId) => $.ajax({ 
        url: API_URL + 'loans/borrow', 
        method: 'POST', 
        contentType: 'application/json', 
        data: JSON.stringify({ 
            bookId: bookId,
            memberId: memberId
        }) 
    }),

    returnBook: (loanId) => $.ajax({
        url: API_URL + 'loans/' + loanId + '/return',
        method: 'PUT' 
    })
};

const FineService = {
    getFines: () => $.get(API_URL + 'fines'), 
};