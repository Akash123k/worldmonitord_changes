#!/bin/bash

# World Monitor Docker Deployment Script

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    print_success "Docker and Docker Compose are installed"
}

# Check if .env file exists
check_env_file() {
    if [ ! -f ".env" ]; then
        print_warning ".env file not found"
        if [ -f ".env.example" ]; then
            print_status "Creating .env file from .env.example"
            cp .env.example .env
            print_success ".env file created. Please edit it with your API keys."
            echo
            echo "Edit the .env file with your API keys:"
            echo "nano .env"
            echo
            echo "Then run this script again."
            exit 1
        else
            print_error ".env.example file not found. Cannot create .env file."
            exit 1
        fi
    else
        print_success ".env file found"
    fi
}

# Check if required API keys are set
check_api_keys() {
    local missing_keys=()
    
    # Check if any API keys are set (basic validation)
    if grep -q "your_.*_key_here" .env; then
        print_warning "Some API keys still contain placeholder values"
        print_warning "The application will work but with limited functionality"
        print_warning "Edit .env file to add your actual API keys for full features"
    else
        print_success "API keys appear to be configured"
    fi
}

# Build and start services
deploy_services() {
    print_status "Building and starting World Monitor services..."
    
    # Pull latest images
    docker-compose pull
    
    # Build and start services
    docker-compose up -d --build
    
    print_success "Services started successfully"
}

# Check service status
check_status() {
    print_status "Checking service status..."
    
    docker-compose ps
    
    # Wait a moment for services to start
    sleep 10
    
    # Check health
    if docker-compose exec worldmonitor wget --quiet --tries=1 --spider http://localhost:3000/api/version; then
        print_success "World Monitor is running and accessible"
        print_success "Access it at: http://localhost:3000"
    else
        print_warning "World Monitor may still be starting up"
        print_status "Check logs with: docker-compose logs -f worldmonitor"
    fi
}

# Show logs
show_logs() {
    print_status "Showing application logs (Ctrl+C to exit)..."
    docker-compose logs -f worldmonitor
}

# Main deployment function
main() {
    echo "=================================="
    echo "  World Monitor Docker Deployer  "
    echo "=================================="
    echo
    
    # Check prerequisites
    check_docker
    check_env_file
    check_api_keys
    
    echo
    print_status "Ready to deploy World Monitor"
    echo
    
    # Ask for confirmation
    read -p "Do you want to proceed with deployment? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_status "Deployment cancelled"
        exit 0
    fi
    
    # Deploy services
    deploy_services
    check_status
    
    echo
    print_success "Deployment completed!"
    echo
    print_status "Useful commands:"
    echo "  View logs:        ./deploy.sh logs"
    echo "  Stop services:    docker-compose down"
    echo "  Restart services: docker-compose restart"
    echo "  Update services:  ./deploy.sh update"
    echo
    print_status "Access World Monitor at: http://localhost:3000"
}

# Handle command line arguments
case "${1:-}" in
    "logs")
        show_logs
        ;;
    "update")
        print_status "Updating World Monitor..."
        docker-compose down
        git pull
        check_env_file
        deploy_services
        check_status
        ;;
    "status")
        docker-compose ps
        ;;
    "stop")
        print_status "Stopping World Monitor..."
        docker-compose down
        print_success "Services stopped"
        ;;
    "restart")
        print_status "Restarting World Monitor..."
        docker-compose restart
        check_status
        ;;
    *)
        main
        ;;
esac