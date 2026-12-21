cmake_minimum_required(VERSION 3.22)
project(arena_goodhartpdf LANGUAGES C)

# El motor ya incluye el adaptador. Para una copia local se puede usar
# -DFETCHCONTENT_SOURCE_DIR_GOODHARTPDF=/ruta/a/GoodhartPDF.
include(FetchContent)
FetchContent_Declare(goodhartpdf
    GIT_REPOSITORY https://github.com/XMihura/GoodhartPDF.git
    GIT_TAG v1.0.0
    GIT_SHALLOW ON
)
FetchContent_MakeAvailable(goodhartpdf)

find_package(Threads REQUIRED)
file(GLOB fuentes CONFIGURE_DEPENDS "${goodhartpdf_SOURCE_DIR}/src/*.c")
add_executable(goodhartpdf ${fuentes})
set_target_properties(goodhartpdf PROPERTIES C_STANDARD 11 C_STANDARD_REQUIRED ON C_EXTENSIONS OFF)
target_include_directories(goodhartpdf PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}/..")
target_compile_definitions(goodhartpdf PRIVATE _POSIX_C_SOURCE=200809L)
if(APPLE)
    target_compile_definitions(goodhartpdf PRIVATE _DARWIN_C_SOURCE)
endif()
if(CMAKE_SYSTEM_PROCESSOR MATCHES "^(arm64|aarch64)$")
    target_compile_options(goodhartpdf PRIVATE -mcpu=native)
elseif(CMAKE_SYSTEM_PROCESSOR MATCHES "^(x86_64|AMD64)$")
    target_compile_options(goodhartpdf PRIVATE -march=native)
endif()
target_link_libraries(goodhartpdf PRIVATE Threads::Threads m ${CMAKE_DL_LIBS})
