# -*- coding: utf-8 -*-
from odoo import models, fields, api, _
from odoo.exceptions import ValidationError
from datetime import date

class FleetFlowVehicle(models.Model):
    _name = 'fleetflow.vehicle'
    _description = 'Professional Vehicle Registry'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _order = 'id desc'

    # Vehicle Basic Info
    name = fields.Char(string='Vehicle Model', required=True, tracking=True)
    license_plate = fields.Char(string='License Plate', required=True, tracking=True)
    vin_number = fields.Char(string='VIN Number', tracking=True)
    
    # Selection Fields
    vehicle_type = fields.Selection([
        ('truck', 'Truck'),
        ('van', 'Delivery Van'),
        ('car', 'Service Car')
    ], string='Type', default='truck')
    
    status = fields.Selection([
        ('available', 'Ready'),
        ('on_trip', 'On Trip'),
        ('in_shop', 'Repair'),
        ('retired', 'Retired')
    ], string='Status', default='available', tracking=True)
    
    fuel_type = fields.Selection([
        ('diesel', 'Diesel'),
        ('petrol', 'Petrol'),
        ('electric', 'Electric')
    ], string='Fuel Type', default='diesel')

    # Measurements
    max_capacity = fields.Float(string='Capacity (kg)', default=1000.0)
    odometer = fields.Float(string='Last Odometer Reading')

    # Relationships
    trip_ids = fields.One2many('fleetflow.trip', 'vehicle_id', string='Trips')
    maintenance_ids = fields.One2many('fleetflow.maintenance', 'vehicle_id', string='Maintenance Logs')

    _sql_constraints = [
        ('license_plate_unique', 'unique(license_plate)', 'The license plate must be unique!')
    ]

class FleetFlowTrip(models.Model):
    _name = 'fleetflow.trip'
    _description = 'Logistics and Trip Management'
    _inherit = ['mail.thread']

    name = fields.Char(string='Trip ID', readonly=True, default='New')
    vehicle_id = fields.Many2one('fleetflow.vehicle', string='Vehicle', required=True)
    driver_id = fields.Many2one('res.users', string='Driver', default=lambda self: self.env.user)
    cargo_weight = fields.Float(string='Cargo Weight (kg)')
    
    start_date = fields.Date(string='Start Date', default=fields.Date.today)
    end_date = fields.Date(string='End Date')
    
    state = fields.Selection([
        ('draft', 'Draft'),
        ('dispatched', 'In Transit'),
        ('done', 'Completed'),
        ('cancel', 'Cancelled')
    ], default='draft', string="Trip Status", tracking=True)

    @api.model
    def create(self, vals):
        if vals.get('name', 'New') == 'New':
            vals['name'] = self.env['ir.sequence'].next_by_code('fleetflow.trip') or 'New'
        return super(FleetFlowTrip, self).create(vals)

    def action_dispatch(self):
        for rec in self:
            if rec.cargo_weight > rec.vehicle_id.max_capacity:
                raise ValidationError(_("Error: Cargo weight exceeds vehicle capacity!"))
            rec.vehicle_id.status = 'on_trip'
            rec.state = 'dispatched'

    def action_complete(self):
        for rec in self:
            rec.vehicle_id.status = 'available'
            rec.state = 'done'
            rec.end_date = fields.Date.today()

class FleetFlowMaintenance(models.Model):
    _name = 'fleetflow.maintenance'
    _description = 'Vehicle Maintenance Records'

    vehicle_id = fields.Many2one('fleetflow.vehicle', string='Vehicle', required=True)
    service_type = fields.Selection([
        ('oil', 'Oil Change'),
        ('tire', 'Tire Rotation'),
        ('engine', 'Engine Repair'),
        ('other', 'Other')
    ], string='Service Type', default='oil')
    description = fields.Text(string='Repair Details')
    cost = fields.Float(string='Maintenance Cost')
    date = fields.Date(string='Service Date', default=date.today())
    
    def action_repair_done(self):
        for rec in self:
            rec.vehicle_id.status = 'available'