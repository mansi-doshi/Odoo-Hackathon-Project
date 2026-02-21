{
    'name': 'FleetFlow: Modular Fleet & Logistics Management',
    'version': '1.0',
    'summary': 'Manage Vehicles, Drivers, Trips, Maintenance and Fuel Logs with Advanced Analytics',
    'description': """
        FleetFlow is a comprehensive fleet management system.
        Key Features:
        - Vehicle & Driver Registry
        - Smart Trip Dispatching with Capacity Validation
        - Fuel and Maintenance Cost Tracking
        - Real-time Analytics (Graph & Pivot)
        - Automated Status Updates
    """,
    'author': 'Your Name / Hackathon Team',
    'website': 'https://yourfleetflow.com',
    'category': 'Logistics/Fleet',
    'sequence': -100,
    'depends': ['base', 'web'],
    'data': [
        'security/ir.model.access.csv',
        'views/trip_views.xml',
    ],
    'demo': [],
    'installable': True,
    'application': True,
    'auto_install': False,
    'license': 'LGPL-3',
}