# ifc2postgis Python Package Documentation

## Overview

The ifc2postgis Python package provides programmatic access to IFC to PostGIS conversion functionality. It can be used independently of the QGIS plugin for scripting, automation, or integration into other Python applications.

## Installation

### Via pip

```bash
pip install ifc2postgis
```

### From Source

```bash
cd D:/Ifc2postgis
pip install -e .
```

### From GitHub

```bash
pip install git+https://github.com/Daniell22-dot/Ifc2postGIS.git
```

## Quick Start

```python
from ifc2postgis.parser import process_ifc

# Convert IFC file to PostGIS
process_ifc(
    file_path="model.ifc",
    db_url="postgresql://neondb_owner:npg_U1I8ivoSFwGM@ep-rapid-glitter-aeyjgkw4-pooler.c-2.us-east-2.aws.neon.tech/ifc?sslmode=require&channel_binding=require",
    srid=4326,
    schema="public",
)
```

## API Reference

### `process_ifc()` Function

The main function for converting IFC files to PostGIS.

```python
from ifc2postgis.parser import process_ifc

process_ifc(
    file_path,      # Path to the IFC file (required)
    db_url,         # PostgreSQL connection URL (required)
    srid,           # EPSG code (optional, default: 4326)
    schema,         # Database schema (optional, default: "public")
    drop_tables,    # Whether to drop existing tables (optional, default: False)
)
```

**Parameters:**

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `file_path` | `str` | Path to the IFC file | (required) |
| `db_url` | `str` | PostgreSQL connection URL | (required) |
| `srid` | `int` | EPSG spatial reference system code | `4326` |
| `schema` | `str` | Database schema name | `"public"` |
| `drop_tables` | `bool` | Whether to drop tables before conversion | `False` |

**Returns:**
- `dict` with conversion results:
  - `success`: `bool` - Whether conversion succeeded
  - `message`: `str` - Human-readable message
  - `tables_created`: `list` - List of table names created
  - `rooms_analyzed`: `int` - Number of rooms analyzed (if room analysis enabled)

**Example Output:**
```python
{
    "success": True,
    "message": "Conversion completed successfully!",
    "tables_created": ["ifc_site", "ifc_building", "ifc_storey", "ifc_space"],
    "rooms_analyzed": 12
}
```

### `parse_ifc()` Function

Parse an IFC file without writing to a database.

```python
from ifc2postgis.parser import parse_ifc

result = parse_ifc(file_path="model.ifc")
```

**Returns:**
- `dict` with parsed IFC data:
  - `elements`: List of IFC elements
  - `hierarchy`: Dictionary representing the IFC spatial hierarchy (site → building → storey → space)
  - `metadata`: Dictionary with IFC file information (version, author, etc.)

### `get_element_info()` Function

Get information about a specific IFC element.

```python
from ifc2postgis.parser import get_element_info

info = get_element_info(file_path="model.ifc", element_id=123)
```

**Returns:**
- `dict` with element information:
  - `id`: Element ID
  - `type`: IFC type (e.g., "IfcWall", "IfcColumn")
  - `properties`: Dictionary of element properties
  - `geometry`: GeoJSON geometry (if available)

## Module Structure

The package is organized as follows:

```
ifc2postgis/
├── __init__.py         # Package init, exports main functions
├── parser.py           # Main IFC parsing and conversion logic
├── cli.py              # Command-line interface entry point
├── __main__.py         # Allows `python -m ifc2postgis`
├── zoning.py           # Room analysis module
├── requirements.txt    # Python dependencies
└── README.md           # This file
```

## Dependencies

### Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `ifcopenshell` | `>=0.9.0.post1,<0.10.0` | IFC parsing and geometry extraction |
| `psycopg2-binary` | `>=2.9,<3.0` | PostgreSQL adapter for Python |
| `click` | `>=8.0,<9.0` | CLI framework |

### Optional Dependencies

| Package | Purpose |
|---------|---------|
| `shapely` | Geometry operations and transformations |
| `pyproj` | CRS transformations |
| `geopandas` | Geospatial data manipulation |

### Installing All Dependencies

```bash
pip install ifc2postgis[all]
# Or manually:
pip install ifcopenshell psycopg2-binary click shapely pyproj geopandas
```

## Python API Examples

### Example 1: Basic Conversion

```python
from ifc2postgis.parser import process_ifc

result = process_ifc(
    file_path="model.ifc",
    db_url="postgresql://user:pass@host:5432/dbname",
    srid=4326,
)

if result["success"]:
    print("Conversion successful!")
    print(f"Tables created: {result['tables_created']}")
    print(f"Rooms analyzed: {result['rooms_analyzed']}")
else:
    print(f"Error: {result['message']}")
```

### Example 2: With Room Analysis

```python
from ifc2postgis.parser import process_ifc

result = process_ifc(
    file_path="model.ifc",
    db_url="postgresql://user:pass@host:5432/dbname",
    srid=4326,
    drop_tables=True,
)

if result["success"]:
    print("Conversion successful!")
    if result["rooms_analyzed"] > 0:
        print(f"Room analysis: {result['rooms_analyzed']} rooms analyzed")
```

### Example 3: Without Dropping Tables

```python
from ifc2postgis.parser import process_ifc

# Append data to existing tables
result = process_ifc(
    file_path="new_model.ifc",
    db_url="postgresql://user:pass@host:5432/dbname",
    srid=4326,
    drop_tables=False,
)

if result["success"]:
    print("Data appended successfully!")
```

### Example 4: Custom Schema

```python
from ifc2postgis.parser import process_ifc

result = process_ifc(
    file_path="model.ifc",
    db_url="postgresql://user:pass@host:5432/dbname",
    srid=4326,
    schema="custom_schema",
)

if result["success"]:
    print(f"Tables created in schema: {result['tables_created']}")
```

## Command-Line Integration

The package can be used from the CLI (installed with the plugin):

```bash
# Convert IFC file
ifc2postgis convert -f model.ifc -d "postgresql://user:pass@host:5432/dbname"

# Check version
ifc2postgis version

# Get help
ifc2postgis help
```

## Python Script Example (Full Workflow)

```python
#!/usr/bin/env python3
"""Full IFC to PostGIS workflow using the Python package."""

from ifc2postgis.parser import process_ifc

def main():
    # Configuration
    ifc_file = "model.ifc"
    db_url = "postgresql://user:pass@host:5432/dbname"
    srid = 4326  # WGS84
    schema = "public"
    drop_tables = True  # Start fresh
    
    print(f"Converting {ifc_file} to PostGIS...")
    print(f"Schema: {schema}, SRID: {srid}")
    
    # Run conversion
    result = process_ifc(
        file_path=ifc_file,
        db_url=db_url,
        srid=srid,
        schema=schema,
        drop_tables=drop_tables,
    )
    
    # Display results
    if result["success"]:
        print("✅ Conversion successful!")
        print(f"   Tables created: {', '.join(result['tables_created'])}")
        if result["rooms_analyzed"] > 0:
            print(f"📊 Room analysis: {result['rooms_analyzed']} rooms")
    else:
        print(f"❌ Conversion failed: {result['message']}")
        return 1
    
    return 0

if __name__ == "__main__":
    exit(main())
```

## Versioning

### Current Version: 0.1.1

### Version History

- **v0.1.0**: Initial release with basic conversion functionality
- **v0.1.1**: Added room analysis, improved error handling, QPIP support

### Semantic Versioning

This project follows [Semantic Versioning](https://semver.org/):
- **MAJOR**: Incompatible API changes
- **MINOR**: New functionality, backward-compatible
- **PATCH**: Bug fixes, backward-compatible

## Contributing

### Development Setup

```bash
# Clone the repository
git clone https://github.com/Daniell22-dot/Ifc2postGIS.git
cd Ifc2postGIS

# Create a virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -e ".[all]"

# Run tests
pytest tests/

# Lint code
black src/
flake8 src/
isort src/
```

### Adding New Features

1. Fork the repository
2. Create a new branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `pytest`
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code of Conduct

Please read the [Code of Conduct](https://github.com/Daniell22-dot/Ifc2postGIS/blob/main/CODE_OF_CONDUCT.md) before contributing.

## License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for full details.

### MIT License Terms

```
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Further Reading

- [IFC Specification](https://standards.buildingsmart.org/IFC/iris/)
- [PostGIS Documentation](https://postgis.net/documentation/)
- [QGIS Developer Guide](https://developer.qgis.org/)
- [ifcOpenShell Documentation](https://ifcopenshell.org/docs/)
- [Click CLI Framework](https://click.palletsprojects.com/en/8.1.x/)