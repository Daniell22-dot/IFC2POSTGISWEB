# ifc2postgis CLI Documentation

## Overview

The ifc2postgis CLI (Command Line Interface) provides a command-line tool for converting IFC files to PostGIS databases without the QGIS graphical interface. It's ideal for automated workflows, scripting, and server-side processing.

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

## Usage

### Basic Command

```bash
ifc2postgis convert -f path/to/model.ifc -d postgresql://user:pass@host:5432/dbname
```

### Available Commands

#### `convert`

Convert an IFC file to PostGIS.

```bash
ifc2postgis convert [options]
```

**Options:**

| Option | Short | Description |
|--------|-------|-------------|
| **File** | `-f` | Path to the IFC file (required) |
| **Database URL** | `-d` | PostgreSQL connection URL (required) |
| **Schema** | `-s` | Database schema name (default: `public`) |
| **Spatial Reference** | `-r` | EPSG code (e.g., `4326`, `32633`) |
| **Drop Tables** | `--drop` | Drop existing tables before conversion |
| **Local CRS** | `--local` | Use SRID 0 (local coordinates) |
| **Room Analysis** | `-z` | Enable room analysis on spaces |

**Examples:**

```bash
# Basic conversion
ifc2postgis convert -f model.ifc -d "postgresql://user:pass@host:5432/dbname"

# With schema and EPSG
ifc2postgis convert -f model.ifc -d "postgresql://user:pass@host:5432/dbname" -s public -r 4326

# With room analysis
ifc2postgis convert -f model.ifc -d "postgresql://user:pass@host:5432/dbname" -z

# Drop tables before conversion
ifc2postgis convert -f model.ifc -d "postgresql://user:pass@host:5432/dbname" --drop
```

#### `version`

Show the version of ifc2postgis.

```bash
ifc2postgis version
```

**Output:**
```
ifc2postgis version 0.1.1
```

#### `help`

Show help for any command.

```bash
ifc2postgis help convert
```

### Configuration via Environment Variables

You can set default values using environment variables:

| Variable | Description |
|----------|-------------|
| `IFC2POSTGIS_SCHEMA` | Default schema name |
| `IFC2POSTGIS_EPSG` | Default EPSG code |
| `IFC2POSTGIS_DROP` | Whether to drop tables (true/false) |
| `IFC2POSTGIS_ANALYZE` | Whether to run room analysis |

**Example:**
```bash
export IFC2POSTGIS_SCHEMA=my_schema
export IFC2POSTGIS_EPSG=32633
ifc2postgis convert -f model.ifc -d "postgresql://user:pass@host:5432/dbname"
```

## Integration with QPIP

The CLI can be used in conjunction with QPIP (QGIS Plugin Installer Package) for automated deployments:

```bash
# Install dependencies via QPIP
qpip install ifc2postgis

# Then use CLI
ifc2postgis convert -f model.ifc -d "$DATABASE_URL"
```

## Python API

The CLI wraps the same functionality as the Python API:

```python
from ifc2postgis.parser import process_ifc

process_ifc(
    file_path="model.ifc",
    db_url="postgresql://user:pass@host:5432/dbname",
    srid=4326,
    schema="public",
    drop_tables=False,
)
```

## Troubleshooting

### Common CLI Issues

1. **Connection refused**
   - Verify the PostgreSQL host and port are correct
   - Ensure PostgreSQL is running
   - Check that PostGIS extension is enabled

2. **Permission denied**
   - Ensure the database user has CREATE privileges
   - Verify the database exists

3. **Table already exists**
   - Use `--drop` flag to drop tables before conversion
   - Or use a different schema name

4. **No data loaded**
   - Check that the IFC file path is correct
   - Verify the IFC file is not corrupted
   - Check the EPSG code matches your data

## Development

### Adding New CLI Commands

The CLI is built using `click`. To add new commands:

```python
import click
from flask import Flask

@click.group()
def cli():
    pass

@cli.command()
@click.option('-f', '--file', required=True, help='IFC file path')
def convert(file):
    """Convert an IFC file to PostGIS."""
    click.echo(f"Converting {file}...")

if __name__ == "__main__":
    cli()
```

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Contact

- **Plugin Repository**: https://plugins.qgis.org/plugins/ifc2postgis/
- **GitHub**: https://github.com/Daniell22-dot/Ifc2postGIS
- **Issues**: https://github.com/Daniell22-dot/Ifc2postGIS/issues