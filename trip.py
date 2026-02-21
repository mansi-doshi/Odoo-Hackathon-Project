from odoo import models, fields, api, _
from odoo.exceptions import ValidationError

class FleetFlowTrip(models.Model):
    _name = 'fleetflow.trip'
    _description = 'Trip Management'

    name = fields.Char(string='Trip Reference', required=True, default=lambda self: _('New'))
    vehicle_id = fields.Many2one('fleetflow.vehicle', string='Vehicle', 
                                 domain=[('status', '=', 'available')], required=True)
    cargo_weight = fields.Float(string='Cargo Weight (kg)', required=True)
    state = fields.Selection([
        ('draft', 'Draft'),
        ('dispatched', 'Dispatched'),
        ('done', 'Completed'),
        ('cancel', 'Cancelled')
    ], default='draft', string='Status')

    # MANDATORY RULE: Capacity Validation
    @api.constrains('cargo_weight', 'vehicle_id')
    def _check_capacity(self):
        for record in self:
            if record.cargo_weight > record.vehicle_id.max_capacity:
                raise ValidationError(_("Alert: Cargo weight (%s kg) exceeds vehicle capacity (%s kg)!") 
                                      % (record.cargo_weight, record.vehicle_id.max_capacity))

    def action_dispatch(self):
        self.vehicle_id.status = 'on_trip'
        self.state = 'dispatched'

    def action_complete(self):
        self.vehicle_id.status = 'available'
        self.state = 'done'