const API_URL = 'https://library-api-lime.vercel.app/api/';

$.ajaxSetup({
    beforeSend: function (xhr) {
        const token = localStorage.getItem('accessToken');
        if (token) {
            xhr.setRequestHeader('Authorization', 'Bearer ' + token);
        }
    }
});

$(document).ajaxError(function(event, jqXHR, ajaxSettings, thrownError){
    if (jqXHR.status === 401 && ajaxSettings.url !== API_URL + 'auth/refresh') {
        return $.ajax({
            url: API_URL + 'auth/refresh',
            method: 'POST',
        }).done(function(res){
            localStorage.setItem('accessToken', res.accessToken);
            $.ajax(ajaxSettings);
        }).fail(() => {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('userRole');
            window.location.href = 'login.html';
        });
    }
});