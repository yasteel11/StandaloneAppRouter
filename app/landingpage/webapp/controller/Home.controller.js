sap.ui.define([
    "sap/ui/core/mvc/Controller",
], function (Controller, URLHelper) {
    "use strict";

    return Controller.extend("landingpage.controller.Home", {
        onInit() {
        },

        onHireTilePress: function () {
            window.open("/odata/v4/employee/Employees", "_blank");
        },

        onRehirePress: function () {
            window.open("www.google.co.za", "_blank");
        }

    });
});