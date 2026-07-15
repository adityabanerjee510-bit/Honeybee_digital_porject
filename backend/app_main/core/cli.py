import typer
from rich.console import Console

from app_main.services.scraper import collect_links, scrape_all

app = typer.Typer(help="YellowPages CLI")
console = Console()


@app.command()
def scrape():
    """
    Scrape category pages and create business_links.txt
    """
    console.print("[cyan]Starting scraping...[/cyan]")
    collect_links()
    console.print("[bold green]✓ business_links.txt generated successfully.[/bold green]")


@app.command()
def dump():
    """
    Read business_links.txt and dump data into MySQL
    """
    console.print("[cyan]Dumping data into MySQL...[/cyan]")
    scrape_all()
    console.print("[bold green]✓ Data dumped successfully.[/bold green]")


if __name__ == "__main__":
    app()