frappe.ui.form.on("Request for Quotation", {
    update_child_field(frm, fieldname, value) {
        ["items"].forEach(table => {
            (frm.doc[table] || []).forEach(r => {
                frappe.model.set_value(r.doctype, r.name, fieldname, value);
            });
        });
    },

    custom_season(frm) {
        frm.events.update_child_field(frm, "custom_season", frm.doc.custom_season);
    },

    custom_branch(frm) {
        frm.events.update_child_field(frm, "custom_branch", frm.doc.custom_branch);
    },

    custom_department(frm) {
        frm.events.update_child_field(frm, "custom_department", frm.doc.custom_department);
    },

    custom_cost_center(frm) {
        frm.events.update_child_field(frm, "custom_cost_center", frm.doc.custom_cost_center);
    },

    custom_project(frm) {
        frm.events.update_child_field(frm, "project_name", frm.doc.custom_project);
    },
});


frappe.ui.form.on("Request for Quotation Item", {
    items_add(frm, cdt, cdn) {
        frappe.model.set_value(cdt, cdn, "custom_season", frm.doc.custom_season);
        frappe.model.set_value(cdt, cdn, "custom_branch", frm.doc.custom_branch);
        frappe.model.set_value(cdt, cdn, "project_name", frm.doc.custom_project);
        frappe.model.set_value(cdt, cdn, "custom_department", frm.doc.custom_department);
        frappe.model.set_value(cdt, cdn, "custom_cost_center", frm.doc.custom_cost_center);
    }
});
