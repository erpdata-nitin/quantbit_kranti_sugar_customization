frappe.ui.form.on("Material Request", {
    onload: function(frm) {
        if (frm.is_new()) {
            frm.set_value("custom_requested_name", frappe.session.user_fullname);
        }
    },

    update_child_field(frm, fieldname, value) {
        ["items"].forEach(table => {
            (frm.doc[table] || []).forEach(r => {
                frappe.model.set_value(r.doctype, r.name, fieldname, value);
            });
        });
    },

    custom_season(frm) {
        frm.events.update_child_field(frm, "season", frm.doc.custom_season);
    },

    custom_branch(frm) {
        frm.events.update_child_field(frm, "branch", frm.doc.custom_branch);
    },

    custom_department(frm) {
        frm.events.update_child_field(frm, "department", frm.doc.custom_department);
    },

    custom_cost_center(frm) {
        frm.events.update_child_field(frm, "cost_center", frm.doc.custom_cost_center);
    },

    custom_project(frm) {
        frm.events.update_child_field(frm, "project", frm.doc.custom_project);
    },
});


frappe.ui.form.on("Material Request Item", {
    items_add(frm, cdt, cdn) {
        frappe.model.set_value(cdt, cdn, "season", frm.doc.custom_season);
        frappe.model.set_value(cdt, cdn, "branch", frm.doc.custom_branch);
        frappe.model.set_value(cdt, cdn, "project", frm.doc.custom_project);
        frappe.model.set_value(cdt, cdn, "department", frm.doc.custom_department);
        frappe.model.set_value(cdt, cdn, "cost_center", frm.doc.custom_cost_center);
    }
});