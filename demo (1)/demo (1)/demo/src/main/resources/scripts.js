function userList() {
   $.ajax({
      url: 'http://localhost:8080/api/users',
      type: 'GET',
      dataType: 'json',
      success: function (users) {
       $("#userTable tbody").remove();
         userListSuccess(users);
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function userListSuccess(users) {
   $.each(users, function (index, user) {
      userAddRow(user);
   });
}

function userAddRow(user) {
   if ($("#userTable tbody").length == 0) {
      $("#userTable").append("<tbody></tbody>");
   }
   $("#userTable tbody").append(

      userBuildTableRow(user));
}

function userBuildTableRow(user) {
   return "<tr>" +

     "<td>" + user.firstname + "</td>" +
     "<td>" + user.lastname + "</td>" +
     "<td>" + "<button type='button' class='btn btn-primary' onclick='deleteUserById("+user.id+");'> DeleteByID </button>" + "</td>" +
     "</tr>";
}

function handleException(request, message, error) {
   let msg = "";
   msg += "Code: " + request.status + "\n";
   msg += "Text: " + request.statusText + "\n";
   if (request.responseJSON != null) {
      msg += "Message" + request.responseJSON.Message + "\n";
   }
   alert(msg);
}

function formClear() {
   $("#firstname").val("");
   $("#lastname").val("");
}

function updateClick() {
   const User = {};
   User.firstname = $("#firstname").val();
   User.lastname = $("#lastname").val();
   userAdd(User);
}

function userAdd(user) {
   $.ajax({
      url: "http://localhost:8080/api/users",
      type: 'POST',
      contentType: "application/json;charset=utf-8",
      data: JSON.stringify(user),
      success: function (user) {
         userAddSuccess(user);
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function deleteAllClick() {
   $.ajax({
      url: 'http://localhost:8080/api/users',
      type: 'DELETE',
      success: function () {
         userDeleteSuccess();
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function userDeleteSuccess() {
   $("#userTable tbody").remove();
}

function userAddSuccess(user) {
   userAddRow(user);
   formClear();
}

function updateAllLastNames() {
   const studentLastName = "Mardi";
   $.ajax({
      url: 'http://localhost:8080/api/users/update-lastnames',
      type: 'PUT',
      contentType: "application/json;charset=utf-8",
      data: JSON.stringify({ lastName: studentLastName }),
      success: function (response) {
         userList();
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function updateAllFirstNames() {
   const studentFirstName = "Arti";
   $.ajax({
      url: 'http://localhost:8080/api/users/update-firstnames',
      type: 'PUT',
      contentType: "application/json;charset=utf-8",
      data: JSON.stringify({ firstName: studentFirstName }),
      success: function (response) {
         userList();
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function deleteEvenIdUsers() {

      $.ajax({
         url: 'http://localhost:8080/api/users/delete-even',
         type: 'DELETE',
         success: function (response) {
            userList();
         },
         error: function (request, message, error) {
            handleException(request, message, error);
         }
      });

}


function deleteUserById(userId) {

      $.ajax({
         url: 'http://localhost:8080/api/users/'+userId,
         type: 'DELETE',
         success: function (response) {
            $("#user-row-"+userId).remove();
            userList();
         },
         error: function (request, message, error) {
            handleException(request, message, error);
         }
      });

}