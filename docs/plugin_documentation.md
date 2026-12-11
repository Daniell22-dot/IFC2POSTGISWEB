# ifc2postgis QGIS Plugin Documentation

## Overview

ifc2postgis is a QGIS plugin that converts IFC (Industry Foundation Classes) building models into PostGIS spatial tables. It enables BIM/GIS interoperability by extracting the IFC spatial hierarchy (site, building, storey, space) and writing each level into related database tables within QGIS.

### Workflow at a glance

1. Install and enable **ifc2postgis** from the QGIS Plugin Manager.
2. Select an IFC file, configure the PostgreSQL connection, schema, and coordinate reference system.
3. Run the conversion and review the progress log.
4. Load the generated layers into QGIS and inspect their attributes or query the PostGIS tables.

The screenshots below show the plugin interface and example output. They are illustrative; your dialogs and data will vary by QGIS version, IFC model, and database provider.

![ifc2postgis conversion dialog in QGIS](../public/Assets/ifc2postgis_dialog_of_the_plugin_in_QGIS.jpg)

![QPIP dependency manager in QGIS](../public/Assets/QPIP%20wizard%20to%20ensure%20all%20dependancies%20are%20installed.jpg)

![Converted IFC space features in QGIS](../public/Assets/Attribut%20Table.jpg)

![Converted IFC storeys in a PostgreSQL database](../public/Assets/Story_tabe..this_a_neon_database_storey_table_shows_Ground_floor_fist_and_second_floor.jpg)

> **Protect database credentials:** Use a connection string with your own credentials in QGIS, but never publish real passwords, tokens, or private connection details in screenshots, logs, or source control.

## Features

- **QPIP Auto-Install**: No manual pip install needed - QPIP automatically manages Python dependencies
- **PostGIS Auto-Creation**: Works on Neon, Supabase, local PostgreSQL - automatic extension creation and table setup
- **IFC Vertex Export**: Writes IFC element vertices as `MULTIPOINT Z` geometries in PostGIS
- **Reparse IFC**: Re-convert without QGIS restart - updates existing tables with new IFC data
- **CRS/SRID Change**: Update coordinate system easily - supports Neon, Supabase, and local PostgreSQL spatial reference systems
- **Scrollable Log**: See conversion progress and errors in real-time

## Installation

### Via QGIS Plugin Repository

1. Open QGIS
2. Go to **Plugins** → **Manage Plugins**
3. Search for "ifc2postgis"
4. Click **Install** (or click the download button next to it)
5. Once installed, click **Enable** to load the plugin. QPIP may open to manage required Python dependencies; follow its prompts and restart QGIS if it requests one.

### Manual Installation

1. Download the latest release from: https://plugins.qgis.org/plugins/ifc2postgis_qgis/version/
2. In QGIS, go to **Plugins** → **Install Plugins from ZIP**
3. Select the downloaded `.zip` file
4. Click **Install plugin**

### Build from Source

```bash
cd D:/Ifc2postgis/ifc2postgis_qgis
# Install QGIS Python dependencies
pip install ifcopenshell psycopg2-binary click
# Install the plugin
cd ifc2postgis_qgis
python -m pip install -e .
```

## Usage

### 1. Loading an IFC File

1. Click the **ifc2postgis** plugin button in the QGIS toolbar
2. The dialog will open with several configuration options

### 2. Configuration Options

| Option | Description |
|--------|-------------|
| **IFC File** | Browse and select your IFC file |
| **PostgreSQL Connection URL** | Enter your database connection string (for example, `postgresql://<user>:<password>@<host>:5432/<database>`). Keep the real credentials private. |
| **Schema** | Database schema name (default: `public`) |
| **Coordinate Reference System (CRS)** | Select the EPSG code for your data (e.g., `EPSG:4326` for WGS84) |
| **Use local coordinates (SRID 0)** | Enable if you don't want to use a geographic CRS |
| **Drop existing tables** | Recreate target tables before conversion. This can delete existing data; back up the target schema first. |

The dialog currently includes a room-analysis checkbox, but those results are not validated and are not documented here as a supported output. Leave it unchecked if you need predictable conversion results.

### 3. Running the Conversion

1. Fill in the configuration options and verify the target database and schema.
2. Click **Convert IFC**.
3. Wait for the progress bar and conversion log to finish.
4. Review the completion message and log for errors before loading the layers.

### 4. Loading Layers into QGIS

After successful conversion, click **Load into QGIS** to add the converted layers to your map canvas.

The following layers will be loaded:
- `ifc_site` - IFC site vertex points
- `ifc_building` - IFC building vertex points
- `ifc_storey` - IFC storey vertex points
- `ifc_space` - IFC space vertex points

The geometry is currently exported as `MULTIPOINT Z` from IfcOpenShell's vertex buffer. These are point geometries, not reconstructed building surfaces or solids; the browser's 3D model preview is a separate visualization.

### 5. Taking Screenshots

Click **Take Screenshot** to capture a screenshot of the QGIS map canvas with your converted layers loaded.

### 6. Reparse IFC

Click **Reparse IFC** to re-run the conversion with your current settings without restarting QGIS. This is useful if you've changed CRS or other settings after the initial conversion.

## Technical Details

### Database Schema

The plugin creates the following tables in PostgreSQL/PostGIS:

| Table | Description | Key Columns |
|-------|-------------|-----------|
| `ifc_site` | IFC site | `id`, `global_id`, `name`, `geom` |
| `ifc_building` | IFC building | `id`, `global_id`, `name`, `site_global_id`, `geom` |
| `ifc_storey` | IFC storey | `id`, `global_id`, `name`, `elevation`, `building_global_id`, `geom` |
| `ifc_space` | IFC space | `id`, `global_id`, `name`, `long_name`, `storey_global_id`, `geom` |

Each non-null `geom` value is currently a `MULTIPOINT Z` geometry containing the element's extracted vertices.

### IFC Hierarchy

The plugin extracts the following IFC hierarchy:
- **Site** → contains **Building(s)**
- **Building** → contains **Storey(s)**
- **Storey** → contains **Space(s)**

### Supported IFC Versions

- IFC 2x3 (most features supported)
- IFC 4 (with extended feature support)

### Dependencies

- `ifcopenshell` - IFC parsing and geometry extraction
- `psycopg2-binary` - PostgreSQL adapter for Python
- `click` - CLI framework for the plugin dialog
- `qgis` - QGIS Python API

## Troubleshooting

### Common Issues

1. **"Invalid PostgreSQL layer" warnings**
   - Check that the schema name is correct
   - Verify the tables exist in your database
   - Ensure the geometry column is named `geom`

2. **Plugin fails to load**
   - Ensure `ifcopenshell` is installed: `pip install ifcopenshell==0.9.0.post1`
   - Verify QGIS version compatibility (QGIS 3.x recommended)

3. **Conversion fails**
   - Check that the IFC file is valid and not corrupted
   - Verify PostgreSQL connection details
   - Ensure PostGIS extension is enabled: `CREATE EXTENSION IF NOT EXISTS postgis;`

4. **No layers loaded after conversion**
   - Use the SQL query below to check your database:
     ```sql
     SELECT table_name, column_name 
     FROM information_schema.columns 
     WHERE table_schema = 'public' 
     AND table_name IN ('ifc_site','ifc_building','ifc_storey','ifc_space')
     AND column_name LIKE 'geom%';
     ```

## Development

### Building the Plugin

```bash
cd D:/Ifc2postgis/ifc2postgis_qgis
pip install -r requirements.txt
python setup.py install
# Or use Poetry:
poetry install
```

### Running Tests

```bash
cd D:/Ifc2postgis/ifc2postgis_qgis
pytest tests/
```

### Plugin Structure

```
ifc2postgis_qgis/
├── __init__.py       # Package init
├── dialog.py         # GUI dialog (main UI)
├── plugin.py         # Plugin entry point
├── parser.py         # IFC parsing module
├── requirements.txt  # Python dependencies
├── icon.png          # Plugin icon
├── metadata.txt      # QGIS plugin metadata
└── README.md         # This file
```

## Version History

### v0.1.1 (Current)
- Initial release with core conversion features
- QPIP auto-install support
- PostGIS auto-creation for Neon, Supabase, local PostgreSQL
- IFC vertex export as MULTIPOINT Z geometry
- Reparse IFC capability
- CRS/SRID change support
- Scrollable conversion log
