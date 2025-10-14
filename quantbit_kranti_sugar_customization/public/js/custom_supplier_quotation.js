frappe.ui.form.on("Supplier Quotation", {
    update_child_field(frm, fieldname, value) {
        ["items"].forEach(table => {
            (frm.doc[table] || []).forEach(r => {
                frappe.model.set_value(r.doctype, r.name, fieldname, value);
            });
        });
    },

    season(frm) {
        frm.events.update_child_field(frm, "season", frm.doc.season);
    },

    branch(frm) {
        frm.events.update_child_field(frm, "branch", frm.doc.branch);
    },

    department(frm) {
        frm.events.update_child_field(frm, "department", frm.doc.department);
    },

    cost_center(frm) {
        frm.events.update_child_field(frm, "cost_center", frm.doc.cost_center);
    },

    project(frm) {
        frm.events.update_child_field(frm, "project", frm.doc.project);
    },
});


frappe.ui.form.on("Supplier Quotation Item", {
    items_add(frm, cdt, cdn) {
        frappe.model.set_value(cdt, cdn, "season", frm.doc.season);
        frappe.model.set_value(cdt, cdn, "branch", frm.doc.branch);
        frappe.model.set_value(cdt, cdn, "project", frm.doc.project);
        frappe.model.set_value(cdt, cdn, "department", frm.doc.department);
        frappe.model.set_value(cdt, cdn, "cost_center", frm.doc.cost_center);
    }
});
