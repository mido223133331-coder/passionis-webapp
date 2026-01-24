#include <iostream>
#include <filesystem>

int main(){
    namespace fs = std::filesystem;
    fs::path assets("assets");
    if(!fs::exists(assets) || !fs::is_directory(assets)){
        std::cout << "Assets folder not found: ./assets\n";
        return 1;
    }
    size_t count = 0;
    std::cout << "Files in ./assets:\n";
    for(auto &p : fs::directory_iterator(assets)){
        if(fs::is_regular_file(p.path())){
            ++count;
            std::cout << " - " << p.path().filename().string() << " (" << fs::file_size(p.path()) << " bytes)\n";
        }
    }
    std::cout << "Total files: " << count << "\n";
    return 0;
}
