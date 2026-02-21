from odoo import models, fields, api, _
from odoo.exceptions import ValidationError

class FleetFlowVehicle(models.Model):
    _name = 'fleetflow.vehicle'
    _description = 'Vehicle Registry'
    _inherit = ['mail.thread']

    name = fields.Char(string='Vehicle Model', required=True)
    license_plate = fields.Char(string='License Plate', required=True)
    max_capacity = fields.Float(string='Max Load Capacity (kg)', required=True)
    odometer = fields.Float(string='Current Odometer', default=0.0)
    acquisition_cost = fields.Float(string='Acquisition Cost')
    
    status = fields.Selection([
        ('available', 'Available'),
        ('on_trip', 'On Trip'),
        ('in_shop', 'In Shop'),
        ('retired', 'Retired')
    ], string='Status', default='available', tracking=True)

    _sql_constraints = [
        ('unique_plate', 'unique(license_plate)', 'License Plate must be unique!')
    ]
    